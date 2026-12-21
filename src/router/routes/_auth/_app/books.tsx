import { createFileRoute } from '@tanstack/react-router'

import { BooksPage } from '@/pages/BooksPage/BooksPage'

export const Route = createFileRoute('/_auth/_app/books')({ component: BooksPage })
