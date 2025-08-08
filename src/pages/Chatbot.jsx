import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Bot, User, Heart, Brain, Activity, Stethoscope, Mic, MicOff, Globe, Volume2 } from 'lucide-react'
import backendService from '../services/backendService'

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your HealthAI assistant. I'm here to help you with health and wellness questions. How can I assist you today?",
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const [backendStatus, setBackendStatus] = useState('checking')
  const messagesEndRef = useRef(null)
  const recognitionRef = useRef(null)
  const synthesisRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      
      // Destroy existing instance if it exists
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      
      // Set language with proper format
      const languageMap = {
        'en': 'en-US',
        'te': 'te-IN',
        'hi': 'hi-IN',
        'ta': 'ta-IN'
      }
      
      recognitionRef.current.lang = languageMap[selectedLanguage] || 'en-US'

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [selectedLanguage])

  // Initialize speech synthesis
  useEffect(() => {
    if ('speechSynthesis' in window) {
      synthesisRef.current = window.speechSynthesis
    }
  }, [])

  // Update welcome message when language changes
  useEffect(() => {
    const currentResponses = responses[selectedLanguage] || responses.en
    setMessages([
      {
        id: 1,
        type: 'bot',
        content: currentResponses.welcome,
        timestamp: new Date()
      }
    ])
  }, [selectedLanguage])

  // Check backend health on component mount
  useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        const isHealthy = await backendService.checkHealth()
        setBackendStatus(isHealthy ? 'connected' : 'disconnected')
      } catch (error) {
        console.error('Backend health check failed:', error)
        setBackendStatus('disconnected')
      }
    }

    checkBackendHealth()
  }, [])

  // Multi-language responses
  const responses = {
    en: {
      welcome: "Hey there! I'm your HealthAI buddy, ready to chat about anything health and wellness related. What's on your mind today?",
      headache: "Oh, headaches can be really frustrating! I totally get it. Here's what usually helps:\n\n• Find a quiet, dark spot to rest\n• Drink plenty of water\n• Try some gentle neck stretches\n• Over-the-counter pain relievers often work well\n\nIf it's really bad or won't go away, definitely check in with a doctor. Better safe than sorry, right?",
      stress: "Stress and anxiety are super common - we all deal with them! Here's what I've found really helps:\n\n• Deep breathing exercises work wonders\n• Meditation or mindfulness can be really calming\n• Getting moving with some exercise\n• Keeping a regular sleep schedule\n• Sometimes talking to a professional really helps\n\nRemember, it's totally normal to need help sometimes. We all do!",
      exercise: "Awesome! Exercise is such a game-changer for health. Here's the scoop:\n\n• Try to get 150 minutes of moderate activity each week\n• Mix in some strength training 2-3 times a week\n• Start easy and work your way up\n• Find stuff you actually enjoy doing\n• Don't forget to stay hydrated!\n\nWhat kind of activities do you like? I'm curious!",
      sleep: "Good sleep is everything! Here's what I've learned works really well:\n\n• Stick to a regular sleep schedule\n• Create a nice bedtime routine\n• Keep your room cool and dark\n• Put away screens an hour before bed\n• Go easy on caffeine and alcohol\n\nEveryone's different, but these usually help a lot!",
      diet: "Nutrition is such a big part of feeling good! Here's what I've picked up:\n\n• Load up on fruits and veggies\n• Go for whole grains when you can\n• Don't forget the protein\n• Stay hydrated with water\n• Try to limit processed stuff and added sugar\n\nWhat's your relationship with food like? I'm here to chat about it!",
      mentalHealth: "Mental health is just as important as physical health - no question about it. Here's what I've found really helps:\n\n• Take time for self-care activities\n• Stay connected with people you care about\n• Therapy can be really helpful\n• Keep a regular routine going\n• Be kind to yourself - you deserve it!\n\nIf you're having a tough time, reaching out to a mental health professional is totally normal and brave. You're definitely not alone in this!",
      default: "I'm here to chat about anything health and wellness related! I love talking about:\n\n• General health stuff\n• Fitness and exercise\n• Mental health and wellbeing\n• Nutrition and food\n• Sleep and rest\n• Managing stress\n\nWhat's on your mind? I'm all ears!"
    },
    te: {
      welcome: "అరే! నేను మీ HealthAI స్నేహితుడు, ఆరోగ్యం మరియు శ్రేయస్సు గురించి ఏదైనా చెప్పడానికి సిద్ధంగా ఉన్నాను. ఈరోజు మీ మనస్సులో ఏమి ఉంది?",
      headache: "అయ్యో, తలనొప్పి నిజంగా బాధాకరంగా ఉంటుంది! నేను పూర్తిగా అర్థం చేసుకున్నాను. ఇది సాధారణంగా ఏమి సహాయపడుతుంది:\n\n• నిశ్శబ్దమైన, చీకటి ప్రదేశంలో విశ్రాంతి తీసుకోండి\n• చాలా నీరు తాగండి\n• కొన్ని సున్నితమైన మెడ స్ట్రెచ్‌లను ప్రయత్నించండి\n• కౌంటర్ పైన్ రిలీవర్లు తరచుగా బాగా పని చేస్తాయి\n\nఇది నిజంగా చెడ్డది లేదా వెళ్లిపోవదు అయితే, ఖచ్చితంగా డాక్టర్‌ను చూడండి. భద్రత ముఖ్యం, సరైనదా?",
      stress: "ఒత్తిడి మరియు ఆందోళన చాలా సాధారణం - మనందరం వాటిని ఎదుర్కొంటాము! నేను నిజంగా సహాయపడేది ఏమిటో కనుగొన్నాను:\n\n• లోతైన శ్వాస వ్యాయామాలు అద్భుతంగా పని చేస్తాయి\n• ధ్యానం లేదా మైండ్‌ఫుల్‌నెస్ నిజంగా శాంతికరంగా ఉంటుంది\n• కొంత వ్యాయామంతో కదలడం\n• క్రమమైన నిద్ర షెడ్యూల్‌ను నిర్వహించడం\n• కొన్నిసార్లు నిపుణుడితో మాట్లాడటం నిజంగా సహాయపడుతుంది\n\nగుర్తుంచుకోండి, కొన్నిసార్లు సహాయం అవసరమవడం పూర్తిగా సాధారణం. మనందరం అలా చేస్తాము!",
      exercise: "అద్భుతం! వ్యాయామం ఆరోగ్యానికి నిజంగా గేమ్-చేంజర్. ఇక్కడ స్కూప్:\n\n• వారానికి 150 నిమిషాల మధ్యస్థ కార్యకలాపాలను పొందడానికి ప్రయత్నించండి\n• వారానికి 2-3 సార్లు కొంత బల శిక్షణను కలపండి\n• సులభంగా ప్రారంభించి మీ మార్గాన్ని పైకి పని చేయండి\n• మీకు నిజంగా ఆనందించే స్టఫ్‌ను కనుగొనండి\n• హైడ్రేట్‌డ్‌గా ఉండడాన్ని మరచిపోవద్దు!\n\nమీకు ఎలాంటి కార్యకలాపాలు నచ్చుతాయి? నేను ఆసక్తిగా ఉన్నాను!",
      sleep: "మంచి నిద్ర ప్రతిదీ! నేను నేర్చుకున్నది నిజంగా బాగా పని చేస్తుంది:\n\n• క్రమమైన నిద్ర షెడ్యూల్‌తో అంటుకోండి\n• మంచి నిద్ర సమయ రూటిన్‌ను సృష్టించండి\n• మీ గదిని చల్లగా మరియు చీకటిగా ఉంచండి\n• నిద్రకు ఒక గంట ముందు స్క్రీన్లను దూరంగా ఉంచండి\n• కెఫీన్ మరియు ఆల్కహాల్‌పై సులభంగా వెళ్లండి\n\nప్రతి ఒక్కరూ భిన్నంగా ఉంటారు, కానీ ఇవి సాధారణంగా చాలా సహాయపడతాయి!",
      diet: "పోషణ మంచిగా ఉండడంలో చాలా పెద్ద భాగం! నేను ఏమి తీసుకున్నానో ఇక్కడ ఉంది:\n\n• పండ్లు మరియు కూరగాయలతో లోడ్ చేయండి\n• మీరు చేయగలిగినప్పుడు మొత్తం గ్రైన్ల కోసం వెళ్లండి\n• ప్రోటీన్‌ను మరచిపోవద్దు\n• నీటితో హైడ్రేట్‌డ్‌గా ఉండండి\n• ప్రాసెస్ చేసిన స్టఫ్ మరియు జోడించిన చక్కరను పరిమితం చేయడానికి ప్రయత్నించండి\n\nఆహారంతో మీ సంబంధం ఎలా ఉంది? దాని గురించి చెప్పడానికి నేను ఇక్కడ ఉన్నాను!",
      mentalHealth: "మానసిక ఆరోగ్యం శారీరక ఆరోగ్యంతో సమానంగా ముఖ్యమైనది - దాని గురించి ఎలాంటి ప్రశ్న లేదు. నేను నిజంగా సహాయపడేది ఏమిటో కనుగొన్నాను:\n\n• స్వయం సంరక్షణ కార్యకలాపాల కోసం సమయం తీసుకోండి\n• మీరు శ్రద్ధ వహించే వ్యక్తులతో కనెక్ట్‌డ్‌గా ఉండండి\n• థెరపీ నిజంగా సహాయపడుతుంది\n• క్రమమైన రూటిన్‌ను కొనసాగించండి\n• మీకు దయగా ఉండండి - మీరు దీనికి అర్హులు!\n\nమీరు కష్టపడుతున్నట్లయితే, మానసిక ఆరోగ్య నిపుణుడిని సంప్రదించడం పూర్తిగా సాధారణం మరియు ధైర్యవంతం. మీరు ఖచ్చితంగా ఈ విషయంలో ఒంటరిగా లేరు!",
      default: "నేను ఆరోగ్యం మరియు శ్రేయస్సు సంబంధిత ఏదైనా గురించి చెప్పడానికి ఇక్కడ ఉన్నాను! నేను చెప్పడానికి ఇష్టపడేవి:\n\n• సాధారణ ఆరోగ్య స్టఫ్\n• ఫిట్‌నెస్ మరియు వ్యాయామం\n• మానసిక ఆరోగ్యం మరియు శ్రేయస్సు\n• పోషణ మరియు ఆహారం\n• నిద్ర మరియు విశ్రాంతి\n• ఒత్తిడిని నిర్వహించడం\n\nమీ మనస్సులో ఏమి ఉంది? నేను అన్ని చెవులు!"
    },
    hi: {
      welcome: "नमस्ते! मैं आपका HealthAI सहायक हूं। मैं आपकी स्वास्थ्य और कल्याण संबंधी प्रश्नों में मदद करने के लिए यहां हूं। मैं आपकी कैसे मदद कर सकता हूं?",
      headache: "मैं समझता हूं कि आपको सिरदर्द का अनुभव हो रहा है। यहां कुछ सुझाव हैं:\n\n• शांत, अंधेरे कमरे में आराम करें\n• पानी से हाइड्रेटेड रहें\n• कोमल गर्दन के खिंचाव को आज़माएं\n• ओवर-द-काउंटर दर्द निवारकों पर विचार करें\n\nयदि आपका सिरदर्द गंभीर, लगातार या अन्य लक्षणों के साथ है, तो कृपया स्वास्थ्य देखभाल पेशेवर से सलाह लें।",
      stress: "तनाव और चिंता सामान्य चुनौतियां हैं। यहां कुछ सामना करने की रणनीतियां हैं:\n\n• गहरी सांस लेने के व्यायाम का अभ्यास करें\n• ध्यान या माइंडफुलनेस आज़माएं\n• नियमित शारीरिक गतिविधि में संलग्न रहें\n• लगातार नींद का कार्यक्रम बनाए रखें\n• मानसिक स्वास्थ्य पेशेवर से बात करने पर विचार करें\n\nयाद रखें, जब जरूरत हो तो मदद मांगना ठीक है।",
      exercise: "बढ़िया! व्यायाम स्वास्थ्य के लिए आवश्यक है। यहां कुछ सिफारिशें हैं:\n\n• साप्ताहिक 150 मिनट की मध्यम गतिविधि का लक्ष्य रखें\n• सप्ताह में 2-3 बार ताकत प्रशिक्षण शामिल करें\n• धीरे-धीरे शुरू करें और धीरे-धीरे तीव्रता बढ़ाएं\n• ऐसी गतिविधियां खोजें जो आपको पसंद हों\n• कसरत के दौरान हाइड्रेटेड रहें\n\nकिस प्रकार का व्यायाम आपको रुचिकर लगता है?",
      sleep: "गुणवत्तापूर्ण नींद स्वास्थ्य के लिए महत्वपूर्ण है। इन युक्तियों को आज़माएं:\n\n• लगातार नींद का कार्यक्रम बनाए रखें\n• आरामदायक सोने की दिनचर्या बनाएं\n• अपने बेडरूम को ठंडा और अंधेरा रखें\n• सोने से 1 घंटे पहले स्क्रीन से बचें\n• कैफीन और शराब को सीमित करें\n\nआप आमतौर पर कितने घंटे सोते हैं?",
      diet: "पोषण स्वास्थ्य में महत्वपूर्ण भूमिका निभाता है। यहां कुछ सामान्य दिशानिर्देश हैं:\n\n• विभिन्न प्रकार के फल और सब्जियां खाएं\n• रिफाइंड अनाज के बजाय साबुत अनाज चुनें\n• दुबले प्रोटीन शामिल करें\n• पानी से हाइड्रेटेड रहें\n• प्रसंस्कृत खाद्य पदार्थ और अतिरिक्त चीनी को सीमित करें\n\nआपके पास क्या विशिष्ट पोषण प्रश्न हैं?",
      mentalHealth: "मानसिक स्वास्थ्य शारीरिक स्वास्थ्य के समान ही महत्वपूर्ण है। यहां कुछ सहायक रणनीतियां हैं:\n\n• स्व-देखभाल गतिविधियों का अभ्यास करें\n• प्रियजनों से जुड़े रहें\n• थेरेपी या परामर्श पर विचार करें\n• नियमित दिनचर्या बनाए रखें\n• अपने प्रति दयालु रहें\n\nयदि आप संघर्ष कर रहे हैं, तो कृपया मानसिक स्वास्थ्य पेशेवर से संपर्क करें। आप अकेले नहीं हैं।",
      default: "मैं आपकी स्वास्थ्य और कल्याण संबंधी प्रश्नों में मदद करने के लिए यहां हूं! मैं सहायता कर सकता हूं:\n\n• सामान्य स्वास्थ्य सलाह\n• फिटनेस और व्यायाम युक्तियां\n• मानसिक स्वास्थ्य समर्थन\n• पोषण मार्गदर्शन\n• नींद में सुधार\n• तनाव प्रबंधन\n\nआप किस बारे में जानना चाहते हैं?"
    },
    ta: {
      welcome: "வணக்கம்! நான் உங்கள் HealthAI உதவியாளர். நான் உங்கள் சுகாதாரம் மற்றும் நல்வாழ்வு கேள்விகளுக்கு உதவ இங்கே இருக்கிறேன். நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      headache: "நீங்கள் தலைவலி அனுபவிக்கிறீர்கள் என்பதை நான் புரிந்துகொள்கிறேன். இதோ சில பரிந்துரைகள்:\n\n• அமைதியான, இருட்டான அறையில் ஓய்வெடுக்கவும்\n• தண்ணீரால் ஹைட்ரேட் செய்யவும்\n• மென்மையான கழுத்து நீட்டிப்புகளை முயற்சிக்கவும்\n• கவுண்டர் வலி நிவாரணிகளைக் கருத்தில் கொள்ளவும்\n\nஉங்கள் தலைவலி கடுமையானது, தொடர்ச்சியானது அல்லது பிற அறிகுறிகளுடன் இருந்தால், தயவுசெய்து சுகாதார நிபுணரை அணுகவும்.",
      stress: "மன அழுத்தம் மற்றும் கவலை பொதுவான சவால்கள். இதோ சில சமாளிக்கும் உத்திகள்:\n\n• ஆழ்ந்த சுவாச பயிற்சிகளை பயிற்சி செய்யவும்\n• தியானம் அல்லது மனநிறைவை முயற்சிக்கவும்\n• வழக்கமான உடல் செயல்பாடுகளில் ஈடுபடவும்\n• நிலையான தூக்க அட்டவணையை பராமரிக்கவும்\n• மனநல நிபுணருடன் பேசுவதைக் கருத்தில் கொள்ளவும்\n\nதேவைப்படும்போது உதவி கேட்பது சரியானது என்பதை நினைவில் கொள்ளவும்.",
      exercise: "சிறந்தது! உடற்பயிற்சி சுகாதாரத்திற்கு அவசியம். இதோ சில பரிந்துரைகள்:\n\n• வாரத்திற்கு 150 நிமிடங்கள் மிதமான செயல்பாட்டை நோக்கமாகக் கொள்ளவும்\n• வாரத்திற்கு 2-3 முறை வலிமை பயிற்சியை சேர்த்துக்கொள்ளவும்\n• மெதுவாக தொடங்கி படிப்படியாக தீவிரத்தை அதிகரிக்கவும்\n• உங்களுக்கு பிடிக்கும் செயல்பாடுகளைக் கண்டறியவும்\n• உடற்பயிற்சி செய்யும்போது ஹைட்ரேட் செய்யவும்\n\nஎந்த வகை உடற்பயிற்சி உங்களுக்கு ஆர்வமாக உள்ளது?",
      sleep: "தரமான தூக்கம் சுகாதாரத்திற்கு முக்கியமானது. இந்த குறிப்புகளை முயற்சிக்கவும்:\n\n• நிலையான தூக்க அட்டவணையை பராமரிக்கவும்\n• ஓய்வு தூக்க நேர வழக்கத்தை உருவாக்கவும்\n• உங்கள் படுக்கை அறையை குளிர்ச்சியாகவும் இருட்டாகவும் வைக்கவும்\n• தூங்குவதற்கு 1 மணி நேரத்திற்கு முன் திரைகளைத் தவிர்க்கவும்\n• காஃபின் மற்றும் ஆல்கஹாலை கட்டுப்படுத்தவும்\n\nநீங்கள் பொதுவாக எத்தனை மணி நேரம் தூங்குகிறீர்கள்?",
      diet: "ஊட்டச்சத்து சுகாதாரத்தில் முக்கிய பங்கு வகிக்கிறது. இதோ சில பொதுவான வழிகாட்டுதல்கள்:\n\n• பல்வேறு வகையான பழங்கள் மற்றும் காய்கறிகளை சாப்பிடவும்\n• சுத்திகரிக்கப்பட்ட தானியங்களை விட முழு தானியங்களைத் தேர்ந்தெடுக்கவும்\n• மெலிந்த புரதங்களை சேர்த்துக்கொள்ளவும்\n• தண்ணீரால் ஹைட்ரேட் செய்யவும்\n• பதப்படுத்தப்பட்ட உணவுகள் மற்றும் சேர்க்கப்பட்ட சர்க்கரைகளை கட்டுப்படுத்தவும்\n\nஉங்களுக்கு என்ன குறிப்பிட்ட ஊட்டச்சத்து கேள்விகள் உள்ளன?",
      mentalHealth: "மனநலம் உடல் சுகாதாரத்தைப் போலவே முக்கியமானது. இதோ சில ஆதரவு உத்திகள்:\n\n• சுய பராமரிப்பு செயல்பாடுகளை பயிற்சி செய்யவும்\n• அன்புக்குரியவர்களுடன் இணைக்கவும்\n• சிகிச்சை அல்லது ஆலோசனையைக் கருத்தில் கொள்ளவும்\n• வழக்கமான வழக்கத்தை பராமரிக்கவும்\n• உங்களுக்கு கருணையாக இருங்கள்\n\nநீங்கள் போராடுகிறீர்கள் என்றால், தயவுசெய்து மனநல நிபுணரை அணுகவும். நீங்கள் தனியாக இல்லை.",
      default: "நான் உங்கள் சுகாதாரம் மற்றும் நல்வாழ்வு கேள்விகளுக்கு உதவ இங்கே இருக்கிறேன்! நான் உதவ முடியும்:\n\n• பொதுவான சுகாதார ஆலோசனைகள்\n• உடற்பயிற்சி மற்றும் உடற்பயிற்சி குறிப்புகள்\n• மனநல ஆதரவு\n• ஊட்டச்சத்து வழிகாட்டுதல்\n• தூக்க மேம்பாடு\n• மன அழுத்த மேலாண்மை\n\nநீங்கள் எதைப் பற்றி அறிய விரும்புகிறீர்கள்?"
    }
  }

  // AI Response Logic using Backend
  const generateAIResponse = async (userMessage) => {
    try {
      // Get AI response from backend
      const response = await backendService.generateAIResponse(userMessage, selectedLanguage)
      
      return response
    } catch (error) {
      console.error('Error generating AI response:', error)
      
      // Fallback to predefined responses if AI fails
      const lowerMessage = userMessage.toLowerCase()
      const currentResponses = responses[selectedLanguage] || responses.en
      
      // Health-related responses
      if (lowerMessage.includes('headache') || lowerMessage.includes('head pain') || 
          lowerMessage.includes('தலைவலி') || lowerMessage.includes('सिरदर्द') || lowerMessage.includes('తలనొప్పి')) {
        return {
          content: currentResponses.headache,
          suggestions: selectedLanguage === 'en' ? 
            ['How long have you had this headache?', 'Are you experiencing any other symptoms?', 'What triggers your headaches?'] :
            selectedLanguage === 'te' ? 
            ['మీకు ఈ తలనొప్పి ఎంత కాలం ఉంది?', 'మీకు ఇతర లక్షణాలు ఉన్నాయా?', 'మీ తలనొప్పికి కారణం ఏమిటి?'] :
            selectedLanguage === 'hi' ? 
            ['आपको यह सिरदर्द कब से है?', 'क्या आप अन्य लक्षणों का अनुभव कर रहे हैं?', 'आपके सिरदर्द का कारण क्या है?'] :
            ['இந்த தலைவலி எவ்வளவு காலமாக உள்ளது?', 'நீங்கள் வேறு அறிகுறிகளை அனுபவிக்கிறீர்களா?', 'உங்கள் தலைவலிக்கு என்ன காரணம்?']
        }
      }
      
      if (lowerMessage.includes('stress') || lowerMessage.includes('anxiety') || 
          lowerMessage.includes('ஒத்தடி') || lowerMessage.includes('तनाव') || lowerMessage.includes('ఒత్తిడి')) {
        return {
          content: currentResponses.stress,
          suggestions: selectedLanguage === 'en' ? 
            ['Would you like breathing exercises?', 'How can I help you relax?', 'Are you getting enough sleep?'] :
            selectedLanguage === 'te' ? 
            ['మీరు శ్వాస వ్యాయామాలు కావాలా?', 'నేను మీకు ఎలా విశ్రాంతి పొందడానికి సహాయం చేయగలను?', 'మీరు తగినంత నిద్ర పొందుతున్నారా?'] :
            selectedLanguage === 'hi' ? 
            ['क्या आप सांस लेने के व्यायाम चाहते हैं?', 'मैं आपको आराम करने में कैसे मदद कर सकता हूं?', 'क्या आप पर्याप्त नींद ले रहे हैं?'] :
            ['நீங்கள் சுவாச பயிற்சிகள் விரும்புகிறீர்களா?', 'நான் உங்களுக்கு எப்படி ஓய்வு பெற உதவ முடியும்?', 'நீங்கள் போதுமான தூக்கம் பெறுகிறீர்களா?']
        }
      }
      
      if (lowerMessage.includes('exercise') || lowerMessage.includes('workout') || lowerMessage.includes('fitness') ||
          lowerMessage.includes('உடற்பயிற்சி') || lowerMessage.includes('व्यायाम') || lowerMessage.includes('వ్యాయామం')) {
        return {
          content: currentResponses.exercise,
          suggestions: selectedLanguage === 'en' ? 
            ['Cardio workouts', 'Strength training', 'Yoga and flexibility', 'Walking and hiking'] :
            selectedLanguage === 'te' ? 
            ['కార్డియో వ్యాయామాలు', 'బల శిక్షణ', 'యోగా మరియు వశ్యత', 'నడక మరియు హైకింగ్'] :
            selectedLanguage === 'hi' ? 
            ['कार्डियो वर्कआउट', 'ताकत प्रशिक्षण', 'योग और लचीलापन', 'चलना और लंबी पैदल यात्रा'] :
            ['கார்டியோ பயிற்சிகள்', 'வலிமை பயிற்சி', 'யோகா மற்றும் நெகிழ்வு', 'நடைபயிற்சி மற்றும் மலை ஏறுதல்']
        }
      }
      
      if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia') ||
          lowerMessage.includes('தூக்கம்') || lowerMessage.includes('नींद') || lowerMessage.includes('నిద్ర')) {
        return {
          content: currentResponses.sleep,
          suggestions: selectedLanguage === 'en' ? 
            ['Sleep hygiene tips', 'Relaxation techniques', 'Sleep tracking', 'When to see a doctor'] :
            selectedLanguage === 'te' ? 
            ['నిద్ర హైజీన్ చిట్కాలు', 'విశ్రాంతి పద్ధతులు', 'నిద్ర ట్రాకింగ్', 'డాక్టర్‌ను ఎప్పుడు చూడాలి'] :
            selectedLanguage === 'hi' ? 
            ['नींद की स्वच्छता के सुझाव', 'आराम की तकनीकें', 'नींद की निगरानी', 'डॉक्टर को कब देखना है'] :
            ['தூக்க சுகாதார குறிப்புகள்', 'ஓய்வு நுட்பங்கள்', 'தூக்க கண்காணிப்பு', 'மருத்துவரை எப்போது பார்க்க வேண்டும்']
        }
      }
      
      if (lowerMessage.includes('diet') || lowerMessage.includes('nutrition') || lowerMessage.includes('food') ||
          lowerMessage.includes('ஊட்டச்சத்து') || lowerMessage.includes('आहार') || lowerMessage.includes('పోషణ')) {
        return {
          content: currentResponses.diet,
          suggestions: selectedLanguage === 'en' ? 
            ['Healthy meal planning', 'Weight management', 'Special dietary needs', 'Supplements'] :
            selectedLanguage === 'te' ? 
            ['ఆరోగ్యకర భోజన ప్రణాళిక', 'బరువు నిర్వహణ', 'ప్రత్యేక ఆహార అవసరాలు', 'అనుపూరకాలు'] :
            selectedLanguage === 'hi' ? 
            ['स्वस्थ भोजन योजना', 'वजन प्रबंधन', 'विशेष आहार आवश्यकताएं', 'पूरक'] :
            ['ஆரோக்கியமான உணவு திட்டமிடல்', 'எடை மேலாண்மை', 'சிறப்பு உணவு தேவைகள்', 'பூரகங்கள்']
        }
      }
      
      if (lowerMessage.includes('mental health') || lowerMessage.includes('depression') || lowerMessage.includes('mood') ||
          lowerMessage.includes('மனநலம்') || lowerMessage.includes('मानसिक स्वास्थ्य') || lowerMessage.includes('మానసిక ఆరోగ్యం')) {
        return {
          content: currentResponses.mentalHealth,
          suggestions: selectedLanguage === 'en' ? 
            ['Self-care activities', 'When to seek professional help', 'Support resources', 'Coping strategies'] :
            selectedLanguage === 'te' ? 
            ['స్వయం సంరక్షణ కార్యకలాపాలు', 'నిపుణ సహాయం ఎప్పుడు కోరాలి', 'మద్దతు వనరులు', 'సమస్యలను ఎదుర్కొనే వ్యూహాలు'] :
            selectedLanguage === 'hi' ? 
            ['स्व-देखभाल गतिविधियां', 'पेशेवर मदद कब लेनी है', 'समर्थन संसाधन', 'सामना करने की रणनीतियां'] :
            ['சுய பராமரிப்பு செயல்பாடுகள்', 'நிபுண உதவி எப்போது தேவை', 'ஆதரவு வளங்கள்', 'சமாளிக்கும் உத்திகள்']
        }
      }
      
      // Default response
      return {
        content: currentResponses.default,
        suggestions: selectedLanguage === 'en' ? 
          ['Mental health support', 'Fitness advice', 'Nutrition tips', 'Sleep help', 'Stress management'] :
          selectedLanguage === 'te' ? 
          ['మానసిక ఆరోగ్య మద్దతు', 'ఫిట్‌నెస్ సలహా', 'పోషణ చిట్కాలు', 'నిద్ర సహాయం', 'ఒత్తిడి నిర్వహణ'] :
          selectedLanguage === 'hi' ? 
          ['मानसिक स्वास्थ्य समर्थन', 'फिटनेस सलाह', 'पोषण युक्तियां', 'नींद में मदद', 'तनाव प्रबंधन'] :
          ['மனநல ஆதரவு', 'உடற்பயிற்சி ஆலோசனை', 'ஊட்டச்சத்து குறிப்புகள்', 'தூக்க உதவி', 'மன அழுத்த மேலாண்மை']
      }
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    try {
      // Get AI response from Gemini
      const aiResponse = await generateAIResponse(inputMessage)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse.content,
        suggestions: aiResponse.suggestions,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error in handleSendMessage:', error)
      // Add error message
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: selectedLanguage === 'en' ? 
          "I'm sorry, I'm having trouble processing your request right now. Please try again in a moment." :
          selectedLanguage === 'te' ? 
          "క్షమించండి, నేను ప్రస్తుతం మీ అభ్యర్థనను ప్రాసెస్ చేయడంలో ఇబ్బంది పడుతున్నాను. దయచేసి కొంచెం సమయం తీసుకుని మళ్లీ ప్రయత్నించండి." :
          selectedLanguage === 'hi' ? 
          "माफ़ करें, मुझे अभी आपके अनुरोध को संसाधित करने में परेशानी हो रही है। कृपया कुछ देर बाद फिर से कोशिश करें।" :
          "மன்னிக்கவும், நான் தற்போது உங்கள் கோரிக்கையை செயலாக்குவதில் சிக்கல் அடைகிறேன். தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        setIsListening(true)
        recognitionRef.current.start()
        console.log('Started listening in language:', selectedLanguage)
      } catch (error) {
        console.error('Error starting speech recognition:', error)
        setIsListening(false)
      }
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop()
        setIsListening(false)
        console.log('Stopped listening')
      } catch (error) {
        console.error('Error stopping speech recognition:', error)
        setIsListening(false)
      }
    }
  }

  const speakMessage = (text) => {
    if (synthesisRef.current && !isSpeaking) {
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      
      // Set language with proper format for speech synthesis
      const languageMap = {
        'en': 'en-US',
        'es': 'es-ES',
        'fr': 'fr-FR',
        'de': 'de-DE',
        'it': 'it-IT',
        'pt': 'pt-PT',
        'hi': 'hi-IN',
        'te': 'te-IN',
        'ta': 'ta-IN',
        'zh': 'zh-CN',
        'ja': 'ja-JP',
        'ko': 'ko-KR'
      }
      
      utterance.lang = languageMap[selectedLanguage] || 'en-US'
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)
      synthesisRef.current.speak(utterance)
    }
  }

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' }
  ]

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === selectedLanguage) || languages[0]
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="health-card"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-health-green to-health-blue rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">HealthAI Assistant</h1>
              <p className="text-gray-600">Your AI-powered health and wellness companion</p>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`w-2 h-2 rounded-full ${
                  backendStatus === 'connected' ? 'bg-green-500 animate-pulse' : 
                  backendStatus === 'checking' ? 'bg-yellow-500 animate-pulse' : 
                  'bg-red-500'
                }`}></div>
                <span className={`text-xs font-medium ${
                  backendStatus === 'connected' ? 'text-green-600' : 
                  backendStatus === 'checking' ? 'text-yellow-600' : 
                  'text-red-600'
                }`}>
                  {backendStatus === 'connected' ? (
                    selectedLanguage === 'en' ? 'Backend Connected' :
                    selectedLanguage === 'te' ? 'బ్యాకెండ్ కనెక్ట్ చేయబడింది' :
                    selectedLanguage === 'hi' ? 'बैकएंड कनेक्टेड' :
                    'பேக்எண்ட் இணைக்கப்பட்டது'
                  ) : backendStatus === 'checking' ? (
                    selectedLanguage === 'en' ? 'Checking Connection...' :
                    selectedLanguage === 'te' ? 'కనెక్షన్ తనిఖీ చేస్తోంది...' :
                    selectedLanguage === 'hi' ? 'कनेक्शन जांच रहा है...' :
                    'இணைப்பை சரிபார்க்கிறது...'
                  ) : (
                    selectedLanguage === 'en' ? 'Backend Disconnected' :
                    selectedLanguage === 'te' ? 'బ్యాకెండ్ డిస్‌కనెక్ట్ చేయబడింది' :
                    selectedLanguage === 'hi' ? 'बैकएंड डिस्कनेक्टेड' :
                    'பேக்எண்ட் துண்டிக்கப்பட்டது'
                  )}
                </span>
              </div>
            </div>
          </div>
          
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Globe className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">{getCurrentLanguage().flag} {getCurrentLanguage().name}</span>
            </button>
            
            {showLanguageMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10"
              >
                <div className="py-2">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        setSelectedLanguage(language.code)
                        setShowLanguageMenu(false)
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2 ${
                        selectedLanguage === language.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      <span>{language.flag}</span>
                      <span className="text-sm">{language.name}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto mb-6 p-4 bg-gray-50 rounded-lg">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
            >
              <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'user' 
                    ? 'bg-primary-500' 
                    : 'bg-gradient-to-r from-health-green to-health-blue'
                }`}>
                  {message.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                                 <div className={`chat-message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}>
                   <div className="whitespace-pre-line">{message.content}</div>
                   {message.type === 'bot' && (
                     <div className="mt-2 flex items-center space-x-2">
                       <button
                         onClick={() => speakMessage(message.content)}
                         disabled={isSpeaking}
                         className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                         title="Listen to message"
                       >
                         <Volume2 className="w-4 h-4" />
                       </button>
                     </div>
                   )}
                   {message.suggestions && (
                     <div className="mt-3 space-y-2">
                       {message.suggestions.map((suggestion, index) => (
                         <button
                           key={index}
                           onClick={() => handleSuggestionClick(suggestion)}
                           className="block w-full text-left px-3 py-2 text-sm bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                         >
                           {suggestion}
                         </button>
                       ))}
                     </div>
                   )}
                 </div>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start mb-4"
            >
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-health-green to-health-blue rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="chat-message bot-message">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-gray-500">
                      {selectedLanguage === 'en' ? 'AI is thinking...' :
                       selectedLanguage === 'te' ? 'AI ఆలోచిస్తోంది...' :
                       selectedLanguage === 'hi' ? 'AI सोच रहा है...' :
                       'AI சிந்திக்கிறது...'}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

                 {/* Quick Actions */}
         <div className="mb-6">
           <h3 className="text-sm font-medium text-gray-700 mb-3">
             {selectedLanguage === 'en' ? 'Quick Actions:' :
              selectedLanguage === 'te' ? 'వేగవంతమైన చర్యలు:' :
              selectedLanguage === 'hi' ? 'त्वरित कार्य:' :
              'விரைவு செயல்கள்:'}
           </h3>
           <div className="flex flex-wrap gap-2">
             {[
               { 
                 icon: Heart, 
                 label: selectedLanguage === 'en' ? 'Health Check' :
                        selectedLanguage === 'te' ? 'ఆరోగ్య పరిశీలన' :
                        selectedLanguage === 'hi' ? 'स्वास्थ्य जांच' :
                        'சுகாதார பரிசோதனை',
                 color: 'from-red-500 to-pink-500' 
               },
               { 
                 icon: Brain, 
                 label: selectedLanguage === 'en' ? 'Mental Health' :
                        selectedLanguage === 'te' ? 'మానసిక ఆరోగ్యం' :
                        selectedLanguage === 'hi' ? 'मानसिक स्वास्थ्य' :
                        'மனநலம்',
                 color: 'from-purple-500 to-pink-500' 
               },
               { 
                 icon: Activity, 
                 label: selectedLanguage === 'en' ? 'Fitness Tips' :
                        selectedLanguage === 'te' ? 'ఫిట్‌నెస్ చిట్కాలు' :
                        selectedLanguage === 'hi' ? 'फिटनेस युक्तियां' :
                        'உடற்பயிற்சி குறிப்புகள்',
                 color: 'from-green-500 to-emerald-500' 
               },
               { 
                 icon: Stethoscope, 
                 label: selectedLanguage === 'en' ? 'Symptom Check' :
                        selectedLanguage === 'te' ? 'లక్షణ పరిశీలన' :
                        selectedLanguage === 'hi' ? 'लक्षण जांच' :
                        'அறிகுறி பரிசோதனை',
                 color: 'from-blue-500 to-cyan-500' 
               }
             ].map((action, index) => {
               const Icon = action.icon
               return (
                 <button
                   key={index}
                   onClick={() => handleSuggestionClick(`${action.label} advice`)}
                   className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r ${action.color} hover:opacity-90 transition-opacity`}
                 >
                   <Icon className="w-4 h-4" />
                   <span>{action.label}</span>
                 </button>
               )
             })}
           </div>
         </div>

        {/* Input Area */}
        <div className="flex space-x-3">
          <div className="flex-1">
                         <textarea
               value={inputMessage}
               onChange={(e) => setInputMessage(e.target.value)}
               onKeyPress={handleKeyPress}
               placeholder={
                 selectedLanguage === 'en' ? "Ask me about health, fitness, mental wellness, or any health-related questions..." :
                 selectedLanguage === 'te' ? "ఆరోగ్యం, ఫిట్‌నెస్, మానసిక శ్రేయస్సు లేదా ఏదైనా ఆరోగ్య సంబంధిత ప్రశ్నల గురించి నన్ను అడగండి..." :
                 selectedLanguage === 'hi' ? "मुझसे स्वास्थ्य, फिटनेस, मानसिक कल्याण या किसी भी स्वास्थ्य संबंधित प्रश्नों के बारे में पूछें..." :
                 "சுகாதாரம், உடற்பயிற்சி, மனநலம் அல்லது எந்த சுகாதார தொடர்பான கேள்விகளைப் பற்றி என்னிடம் கேள்வி கேளுங்கள்..."
               }
               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
               rows="3"
             />
          </div>
          <div className="flex space-x-2">
                         {/* Voice Input Button */}
             <button
               onClick={isListening ? stopListening : startListening}
               disabled={!recognitionRef.current}
               className={`px-4 py-3 rounded-lg transition-colors flex items-center space-x-2 ${
                 isListening 
                   ? 'bg-red-500 text-white hover:bg-red-600' 
                   : 'bg-gray-500 text-white hover:bg-gray-600'
               } disabled:opacity-50 disabled:cursor-not-allowed`}
               title={isListening ? 'Stop listening' : 'Start voice input'}
             >
               {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
               <span className="text-xs">{isListening ? 'Stop' : 'Voice'}</span>
             </button>
            
            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
        </div>
        
                 {/* Voice Status */}
         {isListening && (
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg"
           >
             <div className="flex items-center space-x-2">
               <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
               <span className="text-sm text-red-700 font-medium">
                 Listening in {getCurrentLanguage().name}... Speak now
               </span>
             </div>
           </motion.div>
         )}
         
         {/* Browser Support Warning */}
         {!recognitionRef.current && (
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
           >
             <div className="flex items-center space-x-2">
               <span className="text-sm text-yellow-700 font-medium">
                 ⚠️ Voice input not supported in this browser. Please use Chrome, Edge, or Safari.
               </span>
             </div>
           </motion.div>
         )}
      </motion.div>
    </div>
  )
}

export default Chatbot 