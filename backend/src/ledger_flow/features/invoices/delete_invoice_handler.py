from uuid import UUID
from ledger_flow.features.invoices.models import Invoice
from sqlalchemy.orm import Session

def delete_invoice(invoice_id: UUID, db: Session) -> bool:
    invoice = db.get(Invoice, invoice_id)
    
    if invoice is None:
        return False
    
    db.delete(invoice)
    db.commit()
    return True