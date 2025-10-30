// Sample medical documents for demo purposes
export const sampleMedicalDocuments = [
  {
    id: '1',
    name: 'Prescription - Amoxicillin',
    type: 'prescription',
    originalText: 'Take 500mg twice daily with food. Complete full course even if feeling better. Avoid alcohol.',
    translations: {
      'es': 'Tome 500mg dos veces al día con comida. Complete el tratamiento completo aunque se sienta mejor. Evite el alcohol.',
      'fr': 'Prenez 500mg deux fois par jour avec de la nourriture. Terminez le traitement complet même si vous vous sentez mieux. Évitez l\'alcool.',
      'de': 'Nehmen Sie 500mg zweimal täglich mit dem Essen ein. Beenden Sie die vollständige Behandlung, auch wenn Sie sich besser fühlen. Vermeiden Sie Alkohol.',
      'it': 'Prendi 500mg due volte al giorno con il cibo. Completa il trattamento completo anche se ti senti meglio. Evita l\'alcol.',
      'pt': 'Tome 500mg duas vezes ao dia com comida. Complete o tratamento completo mesmo se estiver se sentindo melhor. Evite álcool.',
      'zh': '每天两次随餐服用500mg。即使感觉好转也要完成整个疗程。避免饮酒。',
      'ja': '1日2回、食事と一緒に500mgを服用してください。気分が良くなっても完全な治療を完了してください。アルコールを避けてください。',
      'ko': '하루에 두 번 식사와 함께 500mg을 복용하세요. 기분이 좋아져도 전체 치료를 완료하세요. 술을 피하세요.',
      'ar': 'تناول 500 مجم مرتين يومياً مع الطعام. أكمل الدورة الكاملة حتى لو شعرت بتحسن. تجنب الكحول.',
      'hi': 'भोजन के साथ दिन में दो बार 500mg लें। बेहतर महसूस करने पर भी पूरा कोर्स पूरा करें। शराब से बचें।'
    }
  },
  {
    id: '2',
    name: 'Lab Results - Blood Test',
    type: 'lab_results',
    originalText: 'Hemoglobin: 14.2 g/dL (Normal: 12-16). White blood cells: 7,500/μL (Normal: 4,500-11,000). Follow up in 3 months.',
    translations: {
      'es': 'Hemoglobina: 14.2 g/dL (Normal: 12-16). Glóbulos blancos: 7,500/μL (Normal: 4,500-11,000). Seguimiento en 3 meses.',
      'fr': 'Hémoglobine: 14.2 g/dL (Normal: 12-16). Globules blancs: 7,500/μL (Normal: 4,500-11,000). Suivi dans 3 mois.',
      'de': 'Hämoglobin: 14.2 g/dL (Normal: 12-16). Weiße Blutkörperchen: 7,500/μL (Normal: 4,500-11,000). Nachsorge in 3 Monaten.',
      'it': 'Emoglobina: 14.2 g/dL (Normale: 12-16). Globuli bianchi: 7,500/μL (Normale: 4,500-11,000). Controllo in 3 mesi.',
      'pt': 'Hemoglobina: 14.2 g/dL (Normal: 12-16). Glóbulos brancos: 7,500/μL (Normal: 4,500-11,000). Acompanhamento em 3 meses.',
      'zh': '血红蛋白：14.2 g/dL（正常：12-16）。白细胞：7,500/μL（正常：4,500-11,000）。3个月后复查。',
      'ja': 'ヘモグロビン：14.2 g/dL（正常：12-16）。白血球：7,500/μL（正常：4,500-11,000）。3ヶ月後にフォローアップ。',
      'ko': '헤모글로빈: 14.2 g/dL (정상: 12-16). 백혈구: 7,500/μL (정상: 4,500-11,000). 3개월 후 추적검사.',
      'ar': 'الهيموجلوبين: 14.2 جم/دل (طبيعي: 12-16). خلايا الدم البيضاء: 7,500/ميكرولتر (طبيعي: 4,500-11,000). متابعة خلال 3 أشهر.',
      'hi': 'हीमोग्लोबिन: 14.2 g/dL (सामान्य: 12-16)। श्वेत रक्त कोशिकाएं: 7,500/μL (सामान्य: 4,500-11,000)। 3 महीने में फॉलो-अप।'
    }
  },
  {
    id: '3',
    name: 'Discharge Instructions',
    type: 'discharge',
    originalText: 'Rest for 48 hours. Avoid heavy lifting. Take pain medication as prescribed. Return if symptoms worsen.',
    translations: {
      'es': 'Descanse por 48 horas. Evite levantar objetos pesados. Tome medicamentos para el dolor según lo recetado. Regrese si los síntomas empeoran.',
      'fr': 'Reposez-vous pendant 48 heures. Évitez de soulever des objets lourds. Prenez les médicaments contre la douleur comme prescrit. Retournez si les symptômes s\'aggravent.',
      'de': 'Ruhen Sie sich 48 Stunden aus. Vermeiden Sie schweres Heben. Nehmen Sie Schmerzmittel wie verschrieben. Kehren Sie zurück, wenn sich die Symptome verschlechtern.',
      'it': 'Riposate per 48 ore. Evitate il sollevamento di carichi pesanti. Prendete i farmaci per il dolore come prescritto. Tornate se i sintomi peggiorano.',
      'pt': 'Descanse por 48 horas. Evite levantar objetos pesados. Tome medicamentos para dor conforme prescrito. Retorne se os sintomas piorarem.',
      'zh': '休息48小时。避免重物搬运。按处方服用止痛药。如果症状恶化请返回。',
      'ja': '48時間休んでください。重い物を持ち上げることを避けてください。処方された痛み止めを服用してください。症状が悪化した場合は戻ってください。',
      'ko': '48시간 휴식을 취하세요. 무거운 물건 들기를 피하세요. 처방된 진통제를 복용하세요. 증상이 악화되면 돌아오세요.',
      'ar': 'ارتح لمدة 48 ساعة. تجنب رفع الأشياء الثقيلة. تناول أدوية الألم كما هو موصوف. عد إذا ساءت الأعراض.',
      'hi': '48 घंटे आराम करें। भारी सामान उठाने से बचें। निर्धारित दर्द की दवा लें। यदि लक्षण बिगड़ते हैं तो वापस आएं।'
    }
  },
  {
    id: '4',
    name: 'Appointment Reminder',
    type: 'appointment',
    originalText: 'Your next appointment is scheduled for March 15th at 2:00 PM with Dr. Smith. Please arrive 15 minutes early.',
    translations: {
      'es': 'Su próxima cita está programada para el 15 de marzo a las 2:00 PM con el Dr. Smith. Por favor llegue 15 minutos antes.',
      'fr': 'Votre prochain rendez-vous est prévu pour le 15 mars à 14h00 avec le Dr. Smith. Veuillez arriver 15 minutes à l\'avance.',
      'de': 'Ihr nächster Termin ist für den 15. März um 14:00 Uhr mit Dr. Smith geplant. Bitte kommen Sie 15 Minuten früher.',
      'it': 'Il tuo prossimo appuntamento è programmato per il 15 marzo alle 14:00 con il Dr. Smith. Per favore arriva 15 minuti prima.',
      'pt': 'Sua próxima consulta está agendada para 15 de março às 14:00 com o Dr. Smith. Por favor, chegue 15 minutos antes.',
      'zh': '您的下次预约安排在3月15日下午2点，与史密斯医生。请提前15分钟到达。',
      'ja': '次回の予約は3月15日午後2時にスミス医師と予定されています。15分前に到着してください。',
      'ko': '다음 예약은 3월 15일 오후 2시에 스미스 박사와 예정되어 있습니다. 15분 일찍 도착해 주세요.',
      'ar': 'موعدك القادم مجدول في 15 مارس الساعة 2:00 مساءً مع د. سميث. يرجى الوصول قبل 15 دقيقة.',
      'hi': 'आपकी अगली अपॉइंटमेंट 15 मार्च को दोपहर 2:00 बजे डॉ. स्मिथ के साथ निर्धारित है। कृपया 15 मिनट पहले पहुंचें।'
    }
  },
  {
    id: '5',
    name: 'Medication Instructions',
    type: 'medication',
    originalText: 'Metformin 500mg: Take one tablet twice daily with meals. May cause stomach upset. Check blood sugar regularly.',
    translations: {
      'es': 'Metformina 500mg: Tome una tableta dos veces al día con las comidas. Puede causar malestar estomacal. Revise el azúcar en sangre regularmente.',
      'fr': 'Metformine 500mg: Prenez un comprimé deux fois par jour avec les repas. Peut causer des maux d\'estomac. Vérifiez régulièrement la glycémie.',
      'de': 'Metformin 500mg: Nehmen Sie eine Tablette zweimal täglich mit den Mahlzeiten ein. Kann Magenverstimmung verursachen. Überprüfen Sie regelmäßig den Blutzucker.',
      'it': 'Metformina 500mg: Prendi una compressa due volte al giorno con i pasti. Può causare disturbi di stomaco. Controlla regolarmente la glicemia.',
      'pt': 'Metformina 500mg: Tome um comprimido duas vezes ao dia com as refeições. Pode causar desconforto estomacal. Verifique o açúcar no sangue regularmente.',
      'zh': '二甲双胍500mg：每天两次随餐服用一片。可能引起胃部不适。定期检查血糖。',
      'ja': 'メトホルミン500mg：食事と一緒に1日2回1錠服用してください。胃の不調を引き起こす可能性があります。定期的に血糖値をチェックしてください。',
      'ko': '메트포르민 500mg: 식사와 함께 하루에 두 번 한 알씩 복용하세요. 위장 불편을 일으킬 수 있습니다. 정기적으로 혈당을 확인하세요.',
      'ar': 'ميتفورمين 500 مجم: تناول قرصاً واحداً مرتين يومياً مع الوجبات. قد يسبب اضطراباً في المعدة. تحقق من سكر الدم بانتظام.',
      'hi': 'मेटफॉर्मिन 500mg: भोजन के साथ दिन में दो बार एक गोली लें। पेट में परेशानी हो सकती है। नियमित रूप से ब्लड शुगर की जांच करें।'
    }
  }
]

export const getSampleDocument = (type: string) => {
  return sampleMedicalDocuments.find(doc => doc.type === type) || sampleMedicalDocuments[0]
}

export const getTranslation = (documentId: string, language: string) => {
  const doc = sampleMedicalDocuments.find(d => d.id === documentId)
  if (!doc) return null
  
  return {
    original: doc.originalText,
    translated: doc.translations[language as keyof typeof doc.translations] || doc.translations['es']
  }
}
