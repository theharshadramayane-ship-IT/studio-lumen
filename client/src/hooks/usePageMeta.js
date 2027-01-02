import { useEffect } from 'react'

/**
 * Updates document.title and meta description for the current page.
 * Call once inside any page component.
 */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', description)
    }
  }, [title, description])
}