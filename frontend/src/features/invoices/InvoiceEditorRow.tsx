import { useId, useRef, useState } from "react"
import type { InvoiceDraft } from "./types"

type EditableField = Exclude<keyof InvoiceDraft, 'status'>
type ValidationErrors = Partial<Record<EditableField, string>>

function validateInvoice(draft: InvoiceDraft): ValidationErrors {
    const errors: ValidationErrors = {}
    const number = draft.number.trim()

    if (number.length < 2 || number.length > 100) {
        errors.number = 'Enter an invoice number with 2–100 characters.'
    }

    const amount = Number(draft.amount)
    if (!Number.isFinite(amount) || amount <= 0) {
        errors.amount = 'Enter an amount greater than zero.'
    }

    if (!draft.issueDate) {
        errors.issueDate = 'Choose an issue date.'
    }

    if (!draft.dueDate) {
        errors.dueDate = 'Choose a due date.'
    }

    return errors
}

type InvoiceEditorRowProps = {
    initialValue: InvoiceDraft
    onSave: (value: InvoiceDraft) => void
    onCancel: () => void
}

export function InvoiceEditorRow({
    initialValue,
    onSave,
    onCancel
}: InvoiceEditorRowProps) {
    const [draft, setDraft] = useState<InvoiceDraft>(initialValue)
    const [hasSubmitted, setHasSubmitted] = useState(false)
    const rowRef = useRef<HTMLTableRowElement>(null)
    const id = useId()
    const errors = hasSubmitted ? validateInvoice(draft) : {}

    function errorId(field: EditableField) {
        return `${id}-${field}-error`
    }

    function renderError(field: EditableField) {
        return errors[field] ? (
            <p id={errorId(field)} className="invoice-editor-row__error" aria-live="polite">
                {errors[field]}
            </p>
        ) : null
    }

    function handleSave() {
        const validationErrors = validateInvoice(draft)
        setHasSubmitted(true)

        const firstInvalidField = Object.keys(validationErrors)[0]
        if (firstInvalidField) {
            rowRef.current
                ?.querySelector<HTMLInputElement>(`input[name="${firstInvalidField}"]`)
                ?.focus()
            return
        }

        onSave({ ...draft, number: draft.number.trim() })
    }

    function updateField<K extends keyof InvoiceDraft>(
        field: K,
        value: InvoiceDraft[K],
    ) {
        setDraft((current) => ({ ...current, [field]: value }))
    }

    return (
        <tr ref={rowRef} className="invoice-editor-row">
            <td>
                <input
                    aria-label="Invoice number"
                    name="number"
                    aria-invalid={Boolean(errors.number)}
                    aria-describedby={errors.number ? errorId('number') : undefined}
                    value={draft.number}
                    onChange={(event) =>
                        updateField('number', event.target.value)
                    }
                />
                {renderError('number')}
            </td>
            <td>
                <input
                    aria-label="Amount"
                    name="amount"
                    aria-invalid={Boolean(errors.amount)}
                    aria-describedby={errors.amount ? errorId('amount') : undefined}
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={draft.amount}
                    onChange={(event) =>
                        updateField('amount', event.target.value)
                    }
                />
                {renderError('amount')}
            </td>
            <td>
                <input
                    aria-label="Issue date"
                    name="issueDate"
                    aria-invalid={Boolean(errors.issueDate)}
                    aria-describedby={errors.issueDate ? errorId('issueDate') : undefined}
                    type="date"
                    value={draft.issueDate}
                    onChange={(event) =>
                        updateField('issueDate', event.target.value)
                    }
                />
                {renderError('issueDate')}
            </td>
            <td>
                <input
                    aria-label="Due date"
                    name="dueDate"
                    aria-invalid={Boolean(errors.dueDate)}
                    aria-describedby={errors.dueDate ? errorId('dueDate') : undefined}
                    type="date"
                    value={draft.dueDate}
                    onChange={(event) =>
                        updateField('dueDate', event.target.value)
                    }
                />
                {renderError('dueDate')}
            </td>
            <td>{draft.status}</td>
            <td>
                <button type="button" onClick={handleSave}>
                    Save
                </button>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </td>
        </tr>
    )
}
