
from database import member_collection
from bson import ObjectId

# Helper function to convert MongoDB object to dict
def member_helper(member) -> dict:
    return {
        "id": str(member["_id"]),
        "full_name": member["full_name"],
        "email": member["email"],
        "age": member["age"],
        "gender": member["gender"],
        "department": member["department"],
        "skills": member["skills"],
        "joining_date": str(member["joining_date"]), # Date object string 
        "is_active": member["is_active"],
        "address": member.get("address"),
        "experience_level": member["experience_level"],
        "expected_salary": member["expected_salary"],
    }

async def add_member(member_data: dict):
    member = await member_collection.insert_one(member_data)
    new_member = await member_collection.find_one({"_id": member.inserted_id})
    return member_helper(new_member)

async def retrieve_members():
    members = []
    async for member in member_collection.find():
        members.append(member_helper(member))
    return members