"use client"
import { SubmitEvent, ReactNode, useState } from "react"
import { FieldFrame } from "./FieldFrame"
import { FormError } from "./FormError"
import { Button } from "./Button"
import { ResponseBody } from "@/types/ResponseBody"

type FieldErrors<Values> = Partial<Record<keyof Values, string>>

type GetField<Values> = <Name extends keyof Values>(name: Name) => {
    value: Values[Name],
    error?: string,
    onChange: (value: Values[Name]) => void
}

type FormProps<Values, Data> = {
    initialValues: Values,
    submitLabel: string,
    validate: (values: Values) => FieldErrors<Values>,
    onSubmit: (values: Values) => Promise<ResponseBody<Data>>,
    onSuccess: (data: Data) => void,
    children: (field: GetField<Values>) => ReactNode
}

export const Form = <Values extends object, Data>({ initialValues, submitLabel, validate, onSubmit, onSuccess, children }: FormProps<Values, Data>) => {
    const [values, setValues] = useState(initialValues)
    const [loading, setLoading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors<Values>>({})
    const [formError, setFormError] = useState("")

    const field: GetField<Values> = (name) => ({
        value: values[name],
        error: fieldErrors[name],
        onChange: (value) => setValues(current => ({ ...current, [name]: value }))
    })

    const handleSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
        evt.preventDefault()
        setFormError("")
        const errors = validate(values)
        setFieldErrors(errors)
        if (Object.values(errors).some(Boolean)) return
        setLoading(true)
        onSubmit(values).then(body => {
            if (body.success) {
                onSuccess(body.data)
            } else {
                setFormError(body.error.message)
                setFieldErrors((body.error.fields ?? {}) as FieldErrors<Values>)
            }
        }).finally(() => setLoading(false))
    }

    return (
        <form onSubmit={handleSubmit}>
            <FieldFrame>
                {formError ? <FormError message={formError} /> : null}
                {children(field)}
                <Button label={submitLabel} loading={loading} />
            </FieldFrame>
        </form>
    )
}