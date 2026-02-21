'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { SubmitEvent, useState } from 'react'

import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Input from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import Typography from '@/components/ui/typography'
import { ContactFormData } from '@/lib/types'
import Success from './Success'

const ENQUIRY_TYPE = {
  CREATOR: 'creator',
  BRAND: 'brand',
} as const

type EnquiryType = (typeof ENQUIRY_TYPE)[keyof typeof ENQUIRY_TYPE]

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>

const REQUIRED_FIELD_ERROR = 'This field is required'

const INITIAL_FORM_DATA: ContactFormData = {
  firstName: '',
  lastName: '',
  email: '',
  mobileNumber: '',
  socials: '',
  company: '',
  enquiry: '',
}

export default function ContactPage() {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(ENQUIRY_TYPE.CREATOR)
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const isCreator = enquiryType === ENQUIRY_TYPE.CREATOR

  const setFieldValue = (field: keyof ContactFormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validateForm = () => {
    const nextErrors: ContactFormErrors = {}

    ;(Object.keys(formData) as (keyof ContactFormData)[]).forEach((field) => {
      if (['socials', 'company'].includes(field)) {
        if (enquiryType === ENQUIRY_TYPE.CREATOR && !formData['socials']?.trim()) {
          nextErrors['socials'] = REQUIRED_FIELD_ERROR
        }

        if (enquiryType === ENQUIRY_TYPE.BRAND && !formData['company']?.trim()) {
          nextErrors['company'] = REQUIRED_FIELD_ERROR
        }

        return
      }

      if (field === 'mobileNumber') {
        if (!/^(\+?6?01)[0-46-9]-*[0-9]{7,8}$/.test(formData[field])) {
          nextErrors[field] = 'Invalid mobile number'
        }
      }

      if (field === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[field])) {
          nextErrors[field] = 'Invalid email address'
        }
      }

      if (!formData[field]?.trim()) {
        nextErrors[field] = REQUIRED_FIELD_ERROR
      }
    })

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitError(null)
    setIsSuccess(false)

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          enquiryType,
          ...formData,
        }),
      })

      if (!response.ok) {
        const responseBody = (await response.json().catch(() => null)) as { error?: string } | null
        throw new Error(
          responseBody?.error ?? 'Failed to submit enquiry form. Please try again later.',
        )
      }

      setFormData(INITIAL_FORM_DATA)
      setErrors({})
      setIsSuccess(true)
    } catch {
      setSubmitError('Failed to submit enquiry form. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return <Success />
  }

  return (
    <Container>
      <section className="grid gap-10 pb-16 md:grid-cols-[1fr_2fr] md:gap-16 md:pb-24">
        <div className="pt-6">
          <Typography
            variant="displayMd"
            className="text-[40px]/[45px] font-semibold md:font-medium"
          >
            Contact Us
          </Typography>
          <Typography variant="bodyMd" className="mt-4 text-[#C3C2C2]">
            Fill up the form or send us an email at{' '}
            <Link
              href="mailto:connect@empwr.asia"
              className="text-primary underline underline-offset-2"
            >
              connect@empwr.asia
            </Link>
          </Typography>
        </div>

        <form className="space-y-6 md:pt-8" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <Typography variant="bodyLg" className="tracking-[0.5px] text-white">
              Enquiring as a :
            </Typography>

            <RadioGroup
              value={enquiryType}
              onValueChange={(value: EnquiryType) => setEnquiryType(value)}
              className="grid grid-cols-2 gap-3"
            >
              {Object.values(ENQUIRY_TYPE).map((type) => (
                <label
                  key={type}
                  htmlFor={type}
                  className={clsx(
                    'flex h-11 cursor-pointer items-center gap-2 rounded-[4px] border border-gray-400 px-4 transition-colors hover:border-white',
                    enquiryType === type && 'border-white',
                  )}
                >
                  <RadioGroupItem
                    id={type}
                    value={type}
                    className="cursor-pointer border-white/60 text-white [&_[data-slot=radio-group-indicator]_svg]:fill-white"
                  />
                  <Typography variant="bodyMd" className="text-gray-300 capitalize">
                    {type}
                  </Typography>
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="First Name"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={(event) => setFieldValue('firstName', event.target.value)}
              error={Boolean(errors.firstName)}
              helperText={errors.firstName}
            />
            <Input
              label="Last Name"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={(event) => setFieldValue('lastName', event.target.value)}
              error={Boolean(errors.lastName)}
              helperText={errors.lastName}
            />
            <Input
              label={isCreator ? 'Email' : 'Company Email'}
              name="email"
              value={formData.email}
              onChange={(event) => setFieldValue('email', event.target.value)}
              error={Boolean(errors.email)}
              helperText={errors.email}
            />
            <Input
              label="Mobile Number"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={(event) => setFieldValue('mobileNumber', event.target.value)}
              error={Boolean(errors.mobileNumber)}
              helperText={errors.mobileNumber}
            />
          </div>
          {isCreator ? (
            <Input
              label="Social Account Links"
              name="socials"
              type="text"
              value={formData.socials}
              onChange={(event) => setFieldValue('socials', event.target.value)}
              error={Boolean(errors.socials)}
              helperText={errors.socials}
            />
          ) : (
            <Input
              label="Company Name"
              name="company"
              type="text"
              value={formData.company}
              onChange={(event) => setFieldValue('company', event.target.value)}
              error={Boolean(errors.company)}
              helperText={errors.company}
            />
          )}
          <Textarea
            label="Enquiry"
            name="enquiry"
            rows={6}
            value={formData.enquiry}
            onChange={(event) => setFieldValue('enquiry', event.target.value)}
            error={Boolean(errors.enquiry)}
            helperText={errors.enquiry}
          />

          <Typography variant="bodyMd" className="text-[#C3C2C2]">
            By clicking &apos;Submit&apos;, you agree to our{' '}
            <Link href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </Typography>

          {isSuccess && (
            <Typography variant="bodyMd" className="text-primary">
              Your enquiry was submitted successfully.
            </Typography>
          )}

          {submitError && (
            <Typography variant="bodyLg" className="text-error">
              {submitError}
            </Typography>
          )}

          <Button type="submit" size="md" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
        </form>
      </section>
    </Container>
  )
}
