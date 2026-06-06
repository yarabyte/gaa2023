'use client'

import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'

export function CtaSection() {
  return <PageCta {...pageCtas.home} />
}
