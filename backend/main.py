
from fastapi import FastAPI, Body, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import member_collection
from models import MemberSchema, UpdateMemberSchema
from bson import ObjectId
from datetime import date, datetime
import json

app = FastAPI()

# CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Helper function to format MongoDB data
def member_helper(member) -> dict:
    return {
        "id": str(member["_id"]),
        "full_name": member["full_name"],
        "email": member["email"],
        "age": member["age"],
        "gender": member["gender"],
        "department": member["department"],
        "skills": member["skills"],
        "joining_date": str(member["joining_date"]), # Date object to string
        "is_active": member["is_active"],
        "address": member.get("address"),
        "experience_level": member["experience_level"],
        "expected_salary": member["expected_salary"],
    }
@app.get("/")
async def root():
    return {"message": "Welcome to the Member Management API! Go to /docs for interactive testing."}

# 1. POST: Add Member
@app.post("/members/", response_description="Member data added into the database")
async def add_member_data(member: MemberSchema = Body(...)):
    member_dict = member.model_dump() 
    
    if isinstance(member_dict["joining_date"], date):
        member_dict["joining_date"] = datetime.combine(member_dict["joining_date"], datetime.min.time())

    new_member = await member_collection.insert_one(member_dict)
    created_member = await member_collection.find_one({"_id": new_member.inserted_id})
    return member_helper(created_member)

# 2. GET: List All Members
@app.get("/members/", response_description="Members retrieved")
async def get_members():
    members = []
    async for member in member_collection.find():
        members.append(member_helper(member))
    return members

# 3. DELETE: Remove Member
@app.delete("/members/{id}", response_description="Member deleted")
async def delete_member_data(id: str):
    delete_result = await member_collection.delete_one({"_id": ObjectId(id)})
    if delete_result.deleted_count == 1:
        return {"message": "Member deleted successfully"}
    raise HTTPException(status_code=404, detail=f"Member {id} not found")

# 4. PUT: Update Member
@app.put("/members/{id}")
async def update_member_data(id: str, req: UpdateMemberSchema = Body(...)):
    update_data = {k: v for k, v in req.model_dump().items() if v is not None}
    
    if len(update_data) >= 1:
        if "joining_date" in update_data and isinstance(update_data["joining_date"], date):
            update_data["joining_date"] = datetime.combine(update_data["joining_date"], datetime.min.time())

        update_result = await member_collection.update_one(
            {"_id": ObjectId(id)}, {"$set": update_data}
        )
        
        if update_result.modified_count == 1:
            updated_member = await member_collection.find_one({"_id": ObjectId(id)})
            return member_helper(updated_member)
    
    existing_member = await member_collection.find_one({"_id": ObjectId(id)})
    if existing_member:
        return member_helper(existing_member)
        
    raise HTTPException(status_code=404, detail=f"Member {id} not found")