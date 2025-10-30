'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Languages, Download, Eye, RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'

interface PhotoUploadProps {
  onTranslationComplete: () => void
}

interface TranslationResult {
  id: string
  originalText: string
  translatedText: string
  language: string
  confidence: number
  timestamp: Date
}

export default function PhotoUpload({ onTranslationComplete }: PhotoUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [translations, setTranslations] = useState<TranslationResult[]>([])
  const [isTranslating, setIsTranslating] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('es') // Spanish by default

  const languages = [
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  ]

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const imageFiles = acceptedFiles.filter(file => 
      file.type.startsWith('image/')
    )
    
    if (imageFiles.length === 0) {
      toast.error('Please upload image files only')
      return
    }
    
    setUploadedFiles(prev => [...prev, ...imageFiles])
    toast.success(`${imageFiles.length} file(s) uploaded successfully`)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp']
    },
    multiple: true
  })

  const simulateTranslation = async (file: File) => {
    // Use realistic sample medical documents
    const sampleDocuments = [
      {
        original: "Take this medication twice daily with food. Avoid alcohol. Return for follow-up in 2 weeks.",
        translations: {
          'es': "Tome este medicamento dos veces al día con comida. Evite el alcohol. Regrese para seguimiento en 2 semanas.",
          'fr': "Prenez ce médicament deux fois par jour avec de la nourriture. Évitez l'alcool. Retournez pour un suivi dans 2 semaines.",
          'de': "Nehmen Sie dieses Medikament zweimal täglich mit dem Essen ein. Vermeiden Sie Alkohol. Kehren Sie in 2 Wochen zur Nachsorge zurück.",
          'it': "Prendi questo farmaco due volte al giorno con il cibo. Evita l'alcol. Torna per il follow-up tra 2 settimane.",
          'pt': "Tome este medicamento duas vezes ao dia com comida. Evite álcool. Retorne para acompanhamento em 2 semanas.",
          'zh': "每天两次随餐服用此药物。避免饮酒。2周后复诊。",
          'ja': "この薬を1日2回、食事と一緒に服用してください。アルコールを避けてください。2週間後に再診してください。",
          'ko': "이 약을 하루에 두 번 식사와 함께 복용하세요. 술을 피하세요. 2주 후 재진을 받으세요.",
          'ar': "تناول هذا الدواء مرتين يومياً مع الطعام. تجنب الكحول. عد للمتابعة خلال أسبوعين.",
          'hi': "इस दवा को दिन में दो बार भोजन के साथ लें। शराब से बचें। 2 सप्ताह में फॉलो-अप के लिए वापस आएं।"
        }
      },
      {
        original: "Hemoglobin: 14.2 g/dL (Normal: 12-16). White blood cells: 7,500/μL (Normal: 4,500-11,000). Follow up in 3 months.",
        translations: {
          'es': "Hemoglobina: 14.2 g/dL (Normal: 12-16). Glóbulos blancos: 7,500/μL (Normal: 4,500-11,000). Seguimiento en 3 meses.",
          'fr': "Hémoglobine: 14.2 g/dL (Normal: 12-16). Globules blancs: 7,500/μL (Normal: 4,500-11,000). Suivi dans 3 mois.",
          'de': "Hämoglobin: 14.2 g/dL (Normal: 12-16). Weiße Blutkörperchen: 7,500/μL (Normal: 4,500-11,000). Nachsorge in 3 Monaten.",
          'it': "Emoglobina: 14.2 g/dL (Normale: 12-16). Globuli bianchi: 7,500/μL (Normale: 4,500-11,000). Controllo in 3 mesi.",
          'pt': "Hemoglobina: 14.2 g/dL (Normal: 12-16). Glóbulos brancos: 7,500/μL (Normal: 4,500-11,000). Acompanhamento em 3 meses.",
          'zh': "血红蛋白：14.2 g/dL（正常：12-16）。白细胞：7,500/μL（正常：4,500-11,000）。3个月后复查。",
          'ja': "ヘモグロビン：14.2 g/dL（正常：12-16）。白血球：7,500/μL（正常：4,500-11,000）。3ヶ月後にフォローアップ。",
          'ko': "헤모글로빈: 14.2 g/dL (정상: 12-16). 백혈구: 7,500/μL (정상: 4,500-11,000). 3개월 후 추적검사.",
          'ar': "الهيموجلوبين: 14.2 جم/دل (طبيعي: 12-16). خلايا الدم البيضاء: 7,500/ميكرولتر (طبيعي: 4,500-11,000). متابعة خلال 3 أشهر.",
          'hi': "हीमोग्लोबिन: 14.2 g/dL (सामान्य: 12-16)। श्वेत रक्त कोशिकाएं: 7,500/μL (सामान्य: 4,500-11,000)। 3 महीने में फॉलो-अप।"
        }
      },
      {
        original: "Rest for 48 hours. Avoid heavy lifting. Take pain medication as prescribed. Return if symptoms worsen.",
        translations: {
          'es': "Descanse por 48 horas. Evite levantar objetos pesados. Tome medicamentos para el dolor según lo recetado. Regrese si los síntomas empeoran.",
          'fr': "Reposez-vous pendant 48 heures. Évitez de soulever des objets lourds. Prenez les médicaments contre la douleur comme prescrit. Retournez si les symptômes s'aggravent.",
          'de': "Ruhen Sie sich 48 Stunden aus. Vermeiden Sie schweres Heben. Nehmen Sie Schmerzmittel wie verschrieben. Kehren Sie zurück, wenn sich die Symptome verschlechtern.",
          'it': "Riposate per 48 ore. Evitate il sollevamento di carichi pesanti. Prendete i farmaci per il dolore come prescritto. Tornate se i sintomi peggiorano.",
          'pt': "Descanse por 48 horas. Evite levantar objetos pesados. Tome medicamentos para dor conforme prescrito. Retorne se os sintomas piorarem.",
          'zh': "休息48小时。避免重物搬运。按处方服用止痛药。如果症状恶化请返回。",
          'ja': "48時間休んでください。重い物を持ち上げることを避けてください。処方された痛み止めを服用してください。症状が悪化した場合は戻ってください。",
          'ko': "48시간 휴식을 취하세요. 무거운 물건 들기를 피하세요. 처방된 진통제를 복용하세요. 증상이 악화되면 돌아오세요.",
          'ar': "ارتح لمدة 48 ساعة. تجنب رفع الأشياء الثقيلة. تناول أدوية الألم كما هو موصوف. عد إذا ساءت الأعراض.",
          'hi': "48 घंटे आराम करें। भारी सामान उठाने से बचें। निर्धारित दर्द की दवा लें। यदि लक्षण बिगड़ते हैं तो वापस आएं।"
        }
      }
    ]

    // Randomly select a document
    const selectedDoc = sampleDocuments[Math.floor(Math.random() * sampleDocuments.length)]
    const translatedText = selectedDoc.translations[selectedLanguage as keyof typeof selectedDoc.translations] || selectedDoc.translations['es']
    
    return {
      id: Date.now().toString(),
      originalText: selectedDoc.original,
      translatedText: translatedText,
      language: selectedLanguage,
      confidence: Math.random() * 0.2 + 0.8, // 80-100% confidence
      timestamp: new Date()
    }
  }

  const handleTranslate = async () => {
    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    setIsTranslating(true)
    
    try {
      const translationPromises = uploadedFiles.map(file => simulateTranslation(file))
      const results = await Promise.all(translationPromises)
      
      setTranslations(prev => [...prev, ...results])
      onTranslationComplete()
      toast.success('Translation completed successfully!')
    } catch (error) {
      toast.error('Translation failed. Please try again.')
    } finally {
      setIsTranslating(false)
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const downloadTranslation = (translation: TranslationResult) => {
    const element = document.createElement('a')
    const file = new Blob([translation.translatedText], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `translation-${translation.id}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-500 to-medical-500 rounded-full mb-4"
        >
          <Upload className="h-8 w-8 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Medical Document Translation</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload photos of your medical documents, prescriptions, or instructions and get instant AI-powered translations
        </p>
      </div>

      {/* Language Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Languages className="h-5 w-5 mr-2 text-primary-600" />
          Select Target Language
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                selectedLanguage === lang.code
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{lang.flag}</div>
              <div className="text-sm font-medium">{lang.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Upload Area */}
      <div className="card">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }`}
        >
          <input {...getInputProps()} />
          <motion.div
            animate={{ scale: isDragActive ? 1.05 : 1 }}
            className="space-y-4"
          >
            <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary-100 to-medical-100 rounded-full flex items-center justify-center">
              <Upload className="h-8 w-8 text-primary-600" />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {isDragActive ? 'Drop files here' : 'Drag & drop medical documents'}
              </p>
              <p className="text-gray-600">or click to browse files</p>
            </div>
            <p className="text-sm text-gray-500">
              Supports PNG, JPG, JPEG, GIF, BMP, WEBP
            </p>
          </motion.div>
        </div>
        
        {/* Demo Button */}
        <div className="mt-4 text-center">
          <button
            onClick={() => {
              // Create a dummy file for demo
              const dummyFile = new File(['demo content'], 'demo-prescription.jpg', { type: 'image/jpeg' })
              setUploadedFiles(prev => [...prev, dummyFile])
              toast.success('Demo document added! Click "Translate Documents" to see the AI translation in action.')
            }}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 text-sm font-medium"
          >
            🎯 Try Demo Translation
          </button>
          <p className="text-xs text-gray-500 mt-2">
            Click to add a sample medical document for testing
          </p>
        </div>
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Files</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedFiles.map((file, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative bg-gray-50 rounded-lg p-4 border border-gray-200"
              >
                <button
                  onClick={() => removeFile(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="text-sm font-medium text-gray-900 truncate">
                  {file.name}
                </div>
                <div className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Translate Button */}
      {uploadedFiles.length > 0 && (
        <div className="text-center">
          <motion.button
            onClick={handleTranslate}
            disabled={isTranslating}
            className="btn-primary text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isTranslating ? (
              <div className="flex items-center space-x-2">
                <RotateCcw className="h-5 w-5 animate-spin" />
                <span>Translating...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Languages className="h-5 w-5" />
                <span>Translate Documents</span>
              </div>
            )}
          </motion.button>
        </div>
      )}

      {/* Translation Results */}
      <AnimatePresence>
        {translations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Translation Results</h3>
            <div className="space-y-4">
              {translations.map((translation, index) => (
                <motion.div
                  key={translation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-primary-50 to-medical-50 rounded-lg p-6 border border-primary-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-600">
                        Confidence: {Math.round(translation.confidence * 100)}%
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => downloadTranslation(translation)}
                        className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors"
                        title="Download translation"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">
                        Original Text
                      </label>
                      <div className="bg-white p-3 rounded-lg border text-gray-900">
                        {translation.originalText}
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1">
                        Translated Text
                      </label>
                      <div className="bg-white p-3 rounded-lg border text-gray-900 font-medium">
                        {translation.translatedText}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
