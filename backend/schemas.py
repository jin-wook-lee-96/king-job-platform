from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class JobBase(BaseModel):
    region: Optional[str] = None
    job_type: Optional[str] = None
    title: Optional[str] = None
    facility_name: Optional[str] = None
    experience: Optional[str] = None
    link: Optional[str] = None
    detail_facility_name: Optional[str] = None
    detail_address: Optional[str] = None
    detail_phone: Optional[str] = None
    body_content: Optional[str] = None
    email: Optional[str] = None

class JobCreate(JobBase):
    pass

class Job(JobBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
