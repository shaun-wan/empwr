'use client'

import { useMemo, useState } from 'react'

import PageHeader from '@/components/PageHeader'
import CreatorCard from '@/components/creators/CreatorCard'
import Container from '@/components/ui/container'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import creatorsData from '@/data/creators.json'
import { usePagination } from '@/hooks/usePagination'
import { Creator } from '@/lib/types'
import { cn } from '@/lib/utils'

const CREATORS_PER_PAGE = 20
const ALL_CATEGORY = 'All'

const creators = creatorsData as Creator[]

export default function CreatorsPage() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY)

  const categories = useMemo(
    () => [ALL_CATEGORY, ...Array.from(new Set(creators.flatMap((creator) => creator.categories)))],
    [],
  )

  const filteredCreators = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return creators
    return creators.filter((creator) => creator.categories.includes(selectedCategory))
  }, [selectedCategory])

  const {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    paginatedItems: paginatedCreators,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  } = usePagination({
    items: filteredCreators,
    itemsPerPage: CREATORS_PER_PAGE,
  })

  return (
    <Container>
      <PageHeader title="Creators" />

      <div className="no-scrollbar -mx-6 mb-8 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0">
        <div className="flex w-max gap-2">
          {categories.map((category) => {
            const isActive = category === selectedCategory
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category)
                  goToPage(1)
                }}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm transition-colors',
                  isActive
                    ? 'border-white bg-white text-black'
                    : 'border-white/20 bg-transparent text-white hover:border-white/60',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {paginatedCreators.length > 0 ? (
        <section
          key={`creator-page-${selectedCategory}-${currentPage}`}
          className="grid grid-cols-2 gap-4 pb-12 md:gap-6 lg:grid-cols-5"
        >
          {paginatedCreators.map((creator) => (
            <div
              key={creator.slug}
              className="animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none"
            >
              <CreatorCard {...creator} className="w-full" hideCategoriesOnMobile />
            </div>
          ))}
        </section>
      ) : (
        <p className="pb-12 text-sm text-white/70">No creators found in this category.</p>
      )}

      {totalPages > 1 && (
        <div className="mb-16 flex justify-center">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  disabled={!hasPreviousPage}
                  onClick={(event) => {
                    event.preventDefault()
                    goToPreviousPage()
                  }}
                />
              </PaginationItem>

              {Array.from({ length: totalPages }).map((_, index) => {
                const page = index + 1
                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      onClick={(event) => {
                        event.preventDefault()
                        goToPage(page)
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                )
              })}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  disabled={!hasNextPage}
                  onClick={(event) => {
                    event.preventDefault()
                    goToNextPage()
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </Container>
  )
}
