'use client'

import Link from 'next/link'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Input from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import Typography from '@/components/ui/typography'

const ENQUIRING_AS = {
  CREATOR: 'creator',
  BRAND: 'brand',
} as const

type EnquiringAs = (typeof ENQUIRING_AS)[keyof typeof ENQUIRING_AS]

export default function ContactPage() {
  const [enquiringAs, setEnquiringAs] = useState<EnquiringAs>(ENQUIRING_AS.CREATOR)

  const isCreator = enquiringAs === ENQUIRING_AS.CREATOR
  const companyOrSocialLabel = isCreator ? 'Social Account Links' : 'Company Name'
  const companyOrSocialHelperText = isCreator ? 'Separate links by comma' : undefined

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

        <form className="space-y-6 md:pt-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <Typography variant="bodyLg" className="tracking-[0.5px] text-white">
              Enquiring as a :
            </Typography>

            <RadioGroup
              value={enquiringAs}
              onValueChange={(value) => setEnquiringAs(value as EnquiringAs)}
              className="grid grid-cols-2 gap-3"
            >
              <label
                htmlFor={ENQUIRING_AS.CREATOR}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-[4px] border border-gray-400 px-4 transition-colors hover:border-white"
              >
                <RadioGroupItem
                  id={ENQUIRING_AS.CREATOR}
                  value={ENQUIRING_AS.CREATOR}
                  className="border-white/60 text-white [&_[data-slot=radio-group-indicator]_svg]:fill-white"
                />
                <Typography variant="bodyMd" className="text-gray-300">
                  Creator
                </Typography>
              </label>

              <label
                htmlFor={ENQUIRING_AS.BRAND}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-[4px] border border-gray-400 px-4 transition-colors hover:border-white"
              >
                <RadioGroupItem
                  id={ENQUIRING_AS.BRAND}
                  value={ENQUIRING_AS.BRAND}
                  className="border-white/60 text-white [&_[data-slot=radio-group-indicator]_svg]:fill-white"
                />
                <Typography variant="bodyMd" className="text-gray-300">
                  Brand
                </Typography>
              </label>
            </RadioGroup>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input label="First Name" type="text" />
            <Input label="Last Name" type="text" />
            <Input label={isCreator ? 'Email' : 'Company Email'} type="email" />
            <Input label="Mobile Number" type="tel" />
          </div>

          <Input label={companyOrSocialLabel} type="text" helperText={companyOrSocialHelperText} />

          <Textarea label="Enquiry" rows={6} />

          <Typography variant="bodyMd" className="text-[#C3C2C2]">
            By clicking &apos;Submit&apos;, you agree to our{' '}
            <Link href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </Typography>

          <Button type="submit" size="md">
            Submit
          </Button>
        </form>
      </section>
    </Container>
  )
}
