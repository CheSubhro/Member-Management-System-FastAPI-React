
from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import date

class MemberSchema(BaseModel):
    full_name: str = Field(..., example="Subhro Dev")
    email: EmailStr = Field(..., example="subhro@example.com")
    age: int = Field(..., gt=18, lt=100)
    gender: str # Radio: Male, Female, Other
    department: str # Select: IT, HR, Sales
    skills: List[str] # Checkbox Group
    joining_date: date # DatePicker
    is_active: bool = True # Switch
    address: Optional[str] = None # TextArea
    experience_level: int = Field(..., ge=1, le=5) # Rate (Stars)
    expected_salary: int = Field(..., ge=10000) # Slider

    class Config:
        schema_extra = {
            "example": {
            "full_name": "Subhro Dev",
            "email": "subhro@example.com",
            "age": 25,
            "gender": "Male",
            "department": "IT",
            "skills": ["React", "Python"],
            "joining_date": "2026-04-07",
            "is_active": True,
            "address": "Kolkata, India",
            "experience_level": 4,
            "expected_salary": 55000
        }
    }   

# Update optional schema
class UpdateMemberSchema(BaseModel):
    full_name: Optional[str]
    email: Optional[EmailStr]
    age: Optional[int]
    gender: Optional[str]
    department: Optional[str]
    skills: Optional[List[str]]
    joining_date: Optional[date]
    is_active: Optional[bool]
    address: Optional[str]
    experience_level: Optional[int]
    expected_salary: Optional[int]