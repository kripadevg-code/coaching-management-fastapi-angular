
from fastapi import APIRouter, Depends, HTTPException
from typing import List
from datetime import datetime
from models.fee import (
    FeeStructure, Invoice, Payment, PaymentStatus,
    FeeStructureCreate, InvoiceCreate, PaymentCreate,
    FeeStructureResponse, InvoiceResponse, PaymentResponse
)
from models.user import User
from routes.auth import get_current_user

router = APIRouter()

@router.post("/structures", response_model=FeeStructureResponse)
async def create_fee_structure(
    fee_data: FeeStructureCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create fee structures")
    
    fee_structure = FeeStructure(**fee_data.dict())
    await fee_structure.insert()
    
    return FeeStructureResponse(
        id=str(fee_structure.id),
        **fee_data.dict(),
        created_at=fee_structure.created_at
    )

@router.get("/structures", response_model=List[FeeStructureResponse])
async def get_fee_structures(current_user: User = Depends(get_current_user)):
    structures = await FeeStructure.find_all().to_list()
    return [
        FeeStructureResponse(
            id=str(structure.id),
            course_id=structure.course_id,
            amount=structure.amount,
            frequency=structure.frequency,
            late_fee=structure.late_fee,
            coaching_center_id=structure.coaching_center_id,
            created_at=structure.created_at
        )
        for structure in structures
    ]

@router.post("/invoices", response_model=InvoiceResponse)
async def create_invoice(
    invoice_data: InvoiceCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    invoice = Invoice(
        **invoice_data.dict(),
        total_amount=invoice_data.amount
    )
    await invoice.insert()
    
    return InvoiceResponse(
        id=str(invoice.id),
        **invoice_data.dict(),
        status=invoice.status,
        late_fee=invoice.late_fee,
        total_amount=invoice.total_amount,
        created_at=invoice.created_at
    )

@router.get("/invoices/student/{student_id}", response_model=List[InvoiceResponse])
async def get_student_invoices(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    invoices = await Invoice.find(Invoice.student_id == student_id).to_list()
    return [
        InvoiceResponse(
            id=str(invoice.id),
            student_id=invoice.student_id,
            fee_structure_id=invoice.fee_structure_id,
            amount=invoice.amount,
            due_date=invoice.due_date,
            status=invoice.status,
            late_fee=invoice.late_fee,
            total_amount=invoice.total_amount,
            created_at=invoice.created_at
        )
        for invoice in invoices
    ]

@router.post("/payments", response_model=PaymentResponse)
async def create_payment(
    payment_data: PaymentCreate,
    current_user: User = Depends(get_current_user)
):
    if current_user.role not in ["admin", "teacher"]:
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    # Update invoice status to paid
    invoice = await Invoice.get(payment_data.invoice_id)
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    
    payment = Payment(
        **payment_data.dict(),
        payment_date=datetime.utcnow()
    )
    await payment.insert()
    
    # Update invoice status
    invoice.status = PaymentStatus.PAID
    await invoice.save()
    
    return PaymentResponse(
        id=str(payment.id),
        **payment_data.dict(),
        payment_date=payment.payment_date,
        created_at=payment.created_at
    )

@router.get("/payments/invoice/{invoice_id}", response_model=List[PaymentResponse])
async def get_invoice_payments(
    invoice_id: str,
    current_user: User = Depends(get_current_user)
):
    payments = await Payment.find(Payment.invoice_id == invoice_id).to_list()
    return [
        PaymentResponse(
            id=str(payment.id),
            invoice_id=payment.invoice_id,
            amount=payment.amount,
            payment_date=payment.payment_date,
            payment_method=payment.payment_method,
            transaction_id=payment.transaction_id,
            remarks=payment.remarks,
            created_at=payment.created_at
        )
        for payment in payments
    ]
