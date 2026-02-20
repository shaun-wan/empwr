import { useMemo, useState } from 'react'

type UsePaginationParams<T> = {
  items: T[]
  itemsPerPage: number
  initialPage?: number
}

export function usePagination<T>({ items, itemsPerPage, initialPage = 1 }: UsePaginationParams<T>) {
  const [currentPage, setCurrentPage] = useState(initialPage)

  const totalPages = Math.ceil(items.length / itemsPerPage)
  const hasNextPage = currentPage < totalPages
  const hasPreviousPage = currentPage > 1

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return items.slice(startIndex, endIndex)
  }, [currentPage, items, itemsPerPage])

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const goToNextPage = () => {
    if (currentPage === totalPages) return
    goToPage(currentPage + 1)
  }

  const goToPreviousPage = () => {
    if (currentPage === 1) return
    goToPage(currentPage - 1)
  }

  return {
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    paginatedItems,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  }
}
