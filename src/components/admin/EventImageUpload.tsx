'use client'

import { useState, useRef, type ChangeEvent } from 'react'
import Image from 'next/image'
import { Upload, X, Loader2 } from 'lucide-react'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { storage } from '@/lib/firebase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { IMAGE_UPLOAD } from '@/lib/constants'

interface EventImageUploadProps {
  value: string
  onChange: (url: string) => void
}

export function EventImageUpload({ value, onChange }: EventImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Selecciona un archivo de imagen válido')
      return
    }

    if (file.size > IMAGE_UPLOAD.MAX_SIZE_BYTES) {
      setError(`La imagen no debe exceder ${IMAGE_UPLOAD.MAX_SIZE_MB}MB`)
      return
    }

    setError('')
    setUploading(true)
    setProgress(0)

    // Demo mode: simulate upload with local preview
    if (!storage) {
      const url = URL.createObjectURL(file)
      const steps = [20, 45, 70, 90, 100]
      for (const p of steps) {
        await new Promise((r) => setTimeout(r, 200))
        setProgress(p)
      }
      onChange(url)
      setUploading(false)
      setProgress(0)
      return
    }

    const timestamp = Date.now()
    const filename = `${IMAGE_UPLOAD.STORAGE_FOLDER}/${timestamp}-${file.name}`
    const storageRef = ref(storage, filename)
    const uploadTask = uploadBytesResumable(storageRef, file)

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        setProgress((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
      },
      (err) => {
        console.error('Upload error:', err)
        setError('Error al subir la imagen')
        setUploading(false)
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
          onChange(downloadURL)
        } catch {
          setError('Error al obtener URL de imagen')
        } finally {
          setUploading(false)
          setProgress(0)
        }
      }
    )
  }

  const handleRemove = () => {
    onChange('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="space-y-3">
      {value && (
        <div className="relative h-48 overflow-hidden rounded-lg border border-border/50">
          <Image src={value} alt="Preview" fill className="object-cover" />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 h-7 w-7"
            onClick={handleRemove}
            disabled={uploading}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
            disabled={uploading}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {Math.round(progress)}%
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Subir imagen
              </>
            )}
          </Button>
        </div>
      </div>

      {uploading && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <Input
        type="url"
        placeholder="O pega una URL de imagen..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={uploading}
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
