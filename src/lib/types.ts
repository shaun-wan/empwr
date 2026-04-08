export type ContactFormData = {
  firstName: string
  lastName: string
  email: string
  mobileNumber: string
  socials?: string
  company?: string
  enquiry: string
}

export type ContactFormPayload = { enquiryType: 'creator' | 'brand' } & ContactFormData

export type Creator = {
  slug: string
  name: string
  categories: string[]
  images: string[]
  bio?: string[]
  socials?: {
    platform: string
    handle: string
    audience: string
    url: string
  }[]
  collaborations?: string[]
}

export type Project = {
  title: string
  description: string
  image: string
  slug: string
  creators: string[]
  services: string[]
  year: string[]
  clients: string[]
  engagement: string[]
}
