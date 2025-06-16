
from beanie import Document
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

class PaymentStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    OVERDUE = "overdue"

class FeeStructure(Document):
    course_id: str
    amount: float
    frequency: str  # monthly, quarterly, annually
    late_fee: float = 0.0
    coaching_center_id: str
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "fee_structures"

class Invoice(Document):
    student_id: str
    fee_structure_id: str
    amount: float
    due_date: datetime
    status: PaymentStatus = PaymentStatus.PENDING
    late_fee: float = 0.0
    total_amount: float
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "invoices"

class Payment(Document):
    invoice_id: str
    amount: float
    payment_date: datetime
    payment_method: str  # cash, card, online
    transaction_id: Optional[str] = None
    remarks: Optional[str] = None
    created_at: datetime = datetime.utcnow()
    
    class Settings:
        name = "payments"

class FeeStructureCreate(BaseModel):
    course_id: str
    amount: float
    frequency: str
    late_fee: float = 0.0
    coaching_center_id: str

class InvoiceCreate(BaseModel):
    student_id: str
    fee_structure_id: str
    amount: float
    due_date: datetime

class PaymentCreate(BaseModel):
    invoice_id: str
    amount: float
    payment_method: str
    transaction_id: Optional[str] = None
    remarks: Optional[str] = None

class FeeStructureResponse(BaseModel):
    id: str
    course_id: str
    amount: float
    frequency: str
    late_fee: float
    coaching_center_id: str
    created_at: datetime

class InvoiceResponse(BaseModel):
    id: str
    student_id: str
    fee_structure_id: str
    amount: float
    due_date: datetime
    status: PaymentStatus
    late_fee: float
    total_amount: float
    created_at: datetime

class PaymentResponse(BaseModel):
    id: str
    invoice_id: str
    amount: float
    payment_date: datetime
    payment_method: str
    transaction_id: Optional[str]
    remarks: Optional[str]
    created_at: datetime
