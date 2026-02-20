export type Creator = {
  slug: string
  name: string
  categories: string[]
  image: string
  bio?: string[]
  socials?: {
    platform: string
    handle: string
    audience: string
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
  engagement: string
}
