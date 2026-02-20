'use client'

import Contact from '@/components/Contact'
import PageHeader from '@/components/PageHeader'
import ProjectListing from '@/components/projects/ProjectListing'
import Container from '@/components/ui/container'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { usePagination } from '@/hooks/usePagination'
import projectsData from '@/lib/data/projects/projects.json'
import { Project } from '@/lib/types'

export default function WorkPage() {
  const NUMBER_OF_PROJECTS_PER_PAGE = 10
  const projects = projectsData as Project[]

  const {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    paginatedItems,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  } = usePagination({
    items: projects,
    itemsPerPage: NUMBER_OF_PROJECTS_PER_PAGE,
  })

  return (
    <>
      <Container>
        <PageHeader title="Work" />
        <ProjectListing projects={paginatedItems} page={currentPage} />
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center">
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
                {Array.from({ length: totalPages }).map((_, index) => (
                  <PaginationItem key={index + 1}>
                    <PaginationLink
                      href="#"
                      isActive={index + 1 === currentPage}
                      onClick={(event) => {
                        event.preventDefault()
                        goToPage(index + 1)
                      }}
                    >
                      {index + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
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
        <div className="mt-20 flex">
          <Contact />
        </div>
      </Container>
    </>
  )
}
