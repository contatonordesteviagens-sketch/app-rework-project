import { useCallback, useRef } from 'react';

interface UseMediaPickerOptions {
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  onSelect: (files: File[]) => void;
  onError?: (error: string) => void;
}

interface UseMediaPickerReturn {
  openPicker: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

export function useMediaPicker({
  accept = 'image/*',
  multiple = false,
  maxSizeMB = 5,
  onSelect,
  onError
}: UseMediaPickerOptions): UseMediaPickerReturn {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;

    // Validate file sizes
    const maxBytes = maxSizeMB * 1024 * 1024;
    const oversizedFiles = files.filter(f => f.size > maxBytes);
    
    if (oversizedFiles.length > 0) {
      onError?.(`Arquivos muito grandes. Máximo: ${maxSizeMB}MB`);
      return;
    }

    onSelect(files);
    
    // Reset input to allow selecting the same file again
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, [maxSizeMB, onSelect, onError]);

  const openPicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  // We need to attach the handler imperatively since we're returning a ref
  // The consumer should render: <input ref={inputRef} type="file" ... onChange={...} />
  // Or we can create a component wrapper
  
  return {
    openPicker,
    inputRef
  };
}

/**
 * Convert a File to a base64 data URL
 */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Resize an image file to a maximum dimension
 */
export async function resizeImage(
  file: File, 
  maxDimension: number = 800
): Promise<Blob> {
  const dataUrl = await fileToDataUrl(file);
  
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let { width, height } = img;
      
      if (width > height && width > maxDimension) {
        height = (height * maxDimension) / width;
        width = maxDimension;
      } else if (height > maxDimension) {
        width = (width * maxDimension) / height;
        height = maxDimension;
      }
      
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get canvas context'));
        return;
      }
      
      ctx.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Could not create blob'));
        },
        'image/jpeg',
        0.85
      );
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}
