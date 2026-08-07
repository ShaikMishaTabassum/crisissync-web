import uuid
from datetime import datetime
from pydantic import BaseModel, EmailStr, ConfigDict
from app.users.models import UserRole


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    email: EmailStr
    full_name: str
    phone_number: str | None
    role: UserRole
    is_active: bool
    is_verified: bool
    created_at: datetime