'use client';
import React from 'react'
import dynamic from 'next/dynamic';
import ERP_Mobile_layout from '@/layout/mobile.layout';
const NoSSRWrapper = dynamic(() => import("@/provider/noSSR.component"), { ssr: false })

export default function AppLayout({ children }) {

  return (
    <NoSSRWrapper>
      <ERP_Mobile_layout>
        {children}
      </ERP_Mobile_layout>
    </NoSSRWrapper>
  )
}
