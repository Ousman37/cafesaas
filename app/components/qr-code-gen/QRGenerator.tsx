// components/QRGenerator.tsx

'use client'

import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'

interface QRGeneratorProps {
  cafeSlug: string
  tableNumber?: number
  size?: number
  className?: string
}

export default function QRGenerator({ 
  cafeSlug, 
  tableNumber, 
  size = 256, 
  className = '' 
}: QRGeneratorProps) {
  // Build URL with optional table parameter
  const baseUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/menu/${cafeSlug}`
  const menuUrl = tableNumber ? `${baseUrl}?table=${tableNumber}` : baseUrl

  const [isGenerating, setIsGenerating] = useState(false)

  // Download as PNG
  const handleDownload = async () => {
    setIsGenerating(true)
    
    const svg = document.getElementById(`qr-${cafeSlug}-${tableNumber || 'main'}`)
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()

    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx?.drawImage(img, 0, 0)
      const pngFile = canvas.toDataURL('image/png')
      
      const downloadLink = document.createElement('a')
      downloadLink.download = `qr-${cafeSlug}${tableNumber ? `-table-${tableNumber}` : ''}.png`
      downloadLink.href = pngFile
      downloadLink.click()
      
      setIsGenerating(false)
    }

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
  }

  return (
    <div className={`text-center ${className}`}>
      <div className="inline-block p-4 bg-white rounded-lg shadow-sm border border-gray-200">
        <QRCodeSVG
          id={`qr-${cafeSlug}-${tableNumber || 'main'}`}
          value={menuUrl}
          size={size}
          level="H" // High error correction
          includeMargin={true}
          fgColor="#5D4037" // CaféOS brown
          bgColor="#FFFFFF"
        />
      </div>
      
      <div className="mt-3 space-y-2">
        <p className="text-xs text-gray-500 break-all">
          {tableNumber ? `Table ${tableNumber}` : 'General'}
        </p>
        <button
          onClick={handleDownload}
          disabled={isGenerating}
          className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
        >
          {isGenerating ? 'Generating...' : '📥 Download'}
        </button>
      </div>
    </div>
  )
}