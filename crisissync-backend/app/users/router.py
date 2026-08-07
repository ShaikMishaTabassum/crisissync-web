from fastapi import APIRouter, Depends
from app.core.deps import get_current_user, require_roles
from app.users.models import User, UserRole
from app.users.schemas import UserResponse

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("/me", response_model=UserResponse)
async def get_my_profile(current_user: User = Depends(get_current_user)):
    return current_user


@router.get("/admin-only", response_model=UserResponse)
async def admin_test(current_user: User = Depends(require_roles(UserRole.COMMAND_ADMIN))):
    return current_user