from fastapi import APIRouter, Depends, HTTPException, status, File, UploadFile
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..core.security import get_current_user
from ..models.user import User
from ..models.knowledge_base import KnowledgeBase
from ..models.document import Document
from ..schemas.knowledge_base import KnowledgeBaseCreate, KnowledgeBaseUpdate, KnowledgeBaseResponse
from ..schemas.document import DocumentCreate, DocumentResponse
from ..services.knowledge_base_service import KnowledgeBaseService
from ..utils.validators import validate_knowledge_base_name
import uuid
import os
from pathlib import Path

router = APIRouter(prefix="/api/knowledge-bases", tags=["knowledge-bases"])

# 初始化知识库服务
def get_knowledge_base_service(db: Session = Depends(get_db)):
    return KnowledgeBaseService(db)

@router.get("/", response_model=List[KnowledgeBaseResponse])
async def list_knowledge_bases(
    current_user: User = Depends(get_current_user),
    service: KnowledgeBaseService = Depends(get_knowledge_base_service)
):
    """获取当前用户的所有知识库"""
    try:
        knowledge_bases = service.get_user_knowledge_bases(current_user.id)
        # 为每个知识库添加文档数量
        response_data = []
        for kb in knowledge_bases:
            kb_dict = kb.__dict__.copy()
            kb_dict['documents_count'] = service.get_document_count_in_knowledge_base(kb.id)
            response_data.append(kb_dict)
        return response_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"获取知识库列表失败: {str(e)}"
        )

@router.post("/", response_model=KnowledgeBaseResponse)
async def create_knowledge_base(
    kb_data: KnowledgeBaseCreate,
    current_user: User = Depends(get_current_user),
    service: KnowledgeBaseService = Depends(get_knowledge_base_service)
):
    """创建新的知识库"""
    try:
        # 验证知识库名称
        validate_knowledge_base_name(kb_data.name)
        
        # 创建知识库
        knowledge_base = service.create_knowledge_base(kb_data, current_user.id)
        return knowledge_base
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"创建知识库失败: {str(e)}"
        )

@router.delete("/{kb_id}")
async def delete_knowledge_base(
    kb_id: str,
    current_user: User = Depends(get_current_user),
    service: KnowledgeBaseService = Depends(get_knowledge_base_service)
):
    """删除知识库及其所有文档"""
    try:
        # 检查知识库是否存在且属于当前用户
        kb = service.get_knowledge_base_by_id_and_user(kb_id, current_user.id)
        if not kb:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="知识库不存在或无权限访问"
            )
        
        # 删除知识库
        service.delete_knowledge_base(kb_id)
        return {"message": "知识库删除成功"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"删除知识库失败: {str(e)}"
        )

@router.get("/{kb_id}/documents", response_model=List[DocumentResponse])
async def list_documents(
    kb_id: str,
    current_user: User = Depends(get_current_user),
    service: KnowledgeBaseService = Depends(get_knowledge_base_service)
):
    """获取知识库中的所有文档"""
    try:
        # 检查知识库是否存在且属于当前用户
        kb = service.get_knowledge_base_by_id_and_user(kb_id, current_user.id)
        if not kb:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="知识库不存在或无权限访问"
            )
        
        # 获取文档列表
        documents = service.get_documents_in_knowledge_base(kb_id)
        return documents
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"获取文档列表失败: {str(e)}"
        )

@router.post("/{kb_id}/documents", response_model=DocumentResponse)
async def upload_document(
    kb_id: str,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    service: KnowledgeBaseService = Depends(get_knowledge_base_service)
):
    """上传文档到知识库"""
    try:
        # 检查知识库是否存在且属于当前用户
        kb = service.get_knowledge_base_by_id_and_user(kb_id, current_user.id)
        if not kb:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="知识库不存在或无权限访问"
            )
        
        # 验证文件类型（这里只接受PDF文件）
        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="只支持PDF文件上传"
            )
        
        # 验证文件大小（限制为10MB）
        contents = await file.read()
        if len(contents) > 10 * 1024 * 1024:  # 10MB
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="文件大小不能超过10MB"
            )
        
        # 重置文件指针
        await file.seek(0)
        
        # 生成唯一文件名
        file_extension = Path(file.filename).suffix if file.filename else ".pdf"
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        
        # 保存文件到本地（在生产环境中应该使用云存储）
        upload_dir = Path("uploads/documents")
        upload_dir.mkdir(parents=True, exist_ok=True)
        file_path = upload_dir / unique_filename
        
        with open(file_path, "wb") as buffer:
            buffer.write(contents)
        
        # 创建文档记录
        document_data = DocumentCreate(
            filename=file.filename or unique_filename,
            file_path=str(file_path),
            file_size=len(contents),
            mime_type=file.content_type,
            pages_count=1,  # 简化处理，实际应该解析PDF获取页数
            knowledge_base_id=kb_id
        )
        
        document = service.create_document(document_data)
        return document
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"上传文档失败: {str(e)}"
        )
