import React, { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: number;
  options?: string[];
}

interface ChatData {
  name?: string;
  consultationType?: string;
  symptoms?: string;
  location?: string;
  preferredTime?: string;
  phone?: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState('welcome');
  const [chatData, setChatData] = useState<ChatData>({});
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    const savedChat = localStorage.getItem('chat_walfred_v1');
    if (savedChat) {
      const parsed = JSON.parse(savedChat);
      setMessages(parsed.messages || []);
      setChatData(parsed.data || {});
      setCurrentStep(parsed.step || 'welcome');
    } else {
      // Initialize with welcome message
      const welcomeMessage: Message = {
        id: Date.now(),
        text: '¡Hola! 👋 Soy el asistente del Dr. Walfred Rueda. Te ayudaré a agendar tu consulta de psiquiatría y salud sexual.\n\n¿Podrías decirme tu nombre?',
        sender: 'assistant',
        timestamp: Date.now()
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chat_walfred_v1', JSON.stringify({
        messages,
        data: chatData,
        step: currentStep
      }));
    }
  }, [messages, chatData, currentStep]);

  // Auto-scroll messages
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const addMessage = (text: string, sender: 'user' | 'assistant', options?: string[]) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      sender,
      timestamp: Date.now(),
      options
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const showTypingIndicator = (duration: number = 1500) => {
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), duration);
  };

  const handleNextStep = (userResponse: string, stepData?: any) => {
    addMessage(userResponse, 'user');
    
    showTypingIndicator();
    
    setTimeout(() => {
      switch (currentStep) {
        case 'welcome':
          setChatData(prev => ({ ...prev, name: userResponse }));
          addMessage(
            `Mucho gusto, ${userResponse} 😊\n\n¿Qué tipo de consulta necesitas?`,
            'assistant',
            ['🧠 Depresión', '😰 Ansiedad', '💑 Disfunción eréctil', '👫 Terapia de pareja', '🔍 Otra consulta']
          );
          setCurrentStep('consultation-type');
          break;

        case 'consultation-type':
          setChatData(prev => ({ ...prev, consultationType: stepData || userResponse }));
          addMessage(
            `Entiendo que necesitas ayuda con ${stepData || userResponse}.\n\n¿Podrías contarme brevemente qué síntomas o situación específica te está afectando?`,
            'assistant'
          );
          setCurrentStep('symptoms');
          break;

        case 'symptoms':
          setChatData(prev => ({ ...prev, symptoms: userResponse }));
          addMessage(
            'Gracias por compartir. Todo se maneja con absoluta confidencialidad.\n\n¿Dónde te gustaría tener la consulta?',
            'assistant',
            ['🏥 Polanco (Masaryk 134)', '🏢 Santa Fe (Vasco de Quiroga 3900)', '💻 En línea (videollamada)', '📱 Necesito más información']
          );
          setCurrentStep('location');
          break;

        case 'location':
          setChatData(prev => ({ ...prev, location: stepData || userResponse }));
          addMessage(
            'Perfecto. ¿Qué **horario** te queda mejor?',
            'assistant',
            ['Lun–Jue 16:00–20:00', 'Sáb 09:00–13:00', 'Dom 09:00–12:00', '🕒 Otro horario']
          );
          setCurrentStep('preferred-time');
          break;

        case 'preferred-time':
          setChatData(prev => ({ ...prev, preferredTime: stepData || userResponse }));
          addMessage(
            'Para finalizar, ¿me compartes tu **teléfono** para confirmar la cita?',
            'assistant'
          );
          setCurrentStep('phone');
          break;

        case 'phone':
          const finalData = { ...chatData, phone: userResponse };
          setChatData(finalData);
          const summary = `👤 Nombre: ${finalData.name}\n🩺 Consulta: ${finalData.consultationType}\n📝 Síntomas: ${finalData.symptoms}\n📍 Ubicación: ${finalData.location}\n🕒 Horario preferido: ${finalData.preferredTime}\n📱 Teléfono: ${userResponse}`;
          addMessage(
            `${summary}\n\n¿Te parece correcto?`,
            'assistant',
            ['✅ Sí, es correcto', '✏️ Necesito corregir algo']
          );
          setCurrentStep('confirmation');
          break;

        case 'confirmation':
          if (userResponse.includes('correcto')) {
            addMessage(
              '¡Perfecto! 🎉\nHe preparado tu solicitud. Puedes enviarla ahora mismo por WhatsApp y un asistente te confirmará la cita.',
              'assistant',
              ['📱 Enviar por WhatsApp', '🕐 Ver horarios', '🎥 Ver entrevistas']
            );
            setCurrentStep('completed');
          } else {
            addMessage(
              '¿Qué te gustaría corregir?',
              'assistant',
              ['Mi nombre', 'Tipo de consulta', 'Ubicación', 'Horario', 'Teléfono', '🔄 Empezar de nuevo']
            );
            setCurrentStep('correction');
          }
          break;

        case 'correction':
          if (userResponse.includes('Empezar de nuevo')) {
            setChatData({});
            addMessage(
              '¡Hola! 👋 Soy el asistente del Dr. Walfred Rueda. Te ayudaré a agendar tu consulta de psiquiatría y salud sexual.\n\n¿Podrías decirme tu nombre?',
              'assistant'
            );
            setCurrentStep('welcome');
          } else {
            addMessage(
              `Por favor, comparte tu nuevo ${userResponse.toLowerCase()}:`,
              'assistant'
            );
          }
          break;

        default:
          break;
      }
    }, 1500);
  };

  const handleOptionClick = (option: string) => {
    let stepData = option;
    let userResponse = option;

    // Handle special actions
    if (option === '📱 Enviar por WhatsApp') {
      const message = `Hola Dr. Walfred Rueda, me interesa agendar una consulta.%0A%0A👤 Nombre: ${chatData.name}%0A🩺 Consulta: ${chatData.consultationType}%0A📝 Síntomas: ${chatData.symptoms}%0A📍 Ubicación: ${chatData.location}%0A🕒 Horario preferido: ${chatData.preferredTime}%0A📱 Teléfono: ${chatData.phone}`;
      window.open(`https://wa.me/5215512999642?text=${message}`, '_blank');
      return;
    }

    if (option === '🕐 Ver horarios') {
      document.getElementById('info-strip')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (option === '🎥 Ver entrevistas') {
      document.getElementById('entrevistas')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Clean up option text
    if (option.includes('🧠')) stepData = 'Depresión';
    else if (option.includes('😰')) stepData = 'Ansiedad';
    else if (option.includes('💑')) stepData = 'Disfunción eréctil';
    else if (option.includes('👫')) stepData = 'Terapia de pareja';
    else if (option.includes('🔍')) stepData = 'Otra consulta';
    else if (option.includes('🏥')) stepData = 'Polanco (Masaryk 134)';
    else if (option.includes('🏢')) stepData = 'Santa Fe (Vasco de Quiroga 3900)';
    else if (option.includes('💻')) stepData = 'En línea (videollamada)';
    else if (option.includes('📱')) stepData = 'Necesito más información';

    handleNextStep(userResponse, stepData);
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      handleNextStep(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className="chat-toggle-btn"
        onClick={toggleChat}
        aria-label="Abrir chat"
      >
        <i className={isOpen ? 'bi bi-x-lg' : 'bi bi-chat-dots'}></i>
      </button>

      {/* Desktop Chat Panel */}
      <div className={`chat-panel d-none d-lg-block ${isOpen ? 'show' : ''}`}>
        <div className="chat-header">
          <h6>Asistente</h6>
          <small>Dr. Walfred Rueda</small>
          <div className="chat-status">
            <div className="status-dot"></div>
            <span>En línea</span>
          </div>
        </div>

        <div className="chat-messages" ref={messagesRef}>
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div className="message-bubble">
                {message.text}
                {message.options && (
                  <div className="message-options">
                    {message.options.map((option, index) => (
                      <button
                        key={index}
                        className="option-btn"
                        onClick={() => handleOptionClick(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message assistant">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
        </div>

        <div className="chat-input">
          <div className="input-group">
            <input
              ref={inputRef}
              type="text"
              className="form-control"
              placeholder="Escribe tu mensaje..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isTyping}
            />
            <button 
              className="btn btn-primary" 
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
            >
              <i className="bi bi-send"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Offcanvas */}
      <div 
        className={`offcanvas offcanvas-end d-lg-none ${isOpen ? 'show' : ''}`}
        data-bs-scroll="false"
        data-bs-backdrop={isOpen}
        style={{ 
          visibility: isOpen ? 'visible' : 'hidden',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)'
        }}
      >
        <div className="chat-header">
          <h6>Asistente</h6>
          <small>Dr. Walfred Rueda</small>
          <div className="chat-status">
            <div className="status-dot"></div>
            <span>En línea</span>
          </div>
        </div>

        <div className="offcanvas-body p-0">
          <div className="chat-messages" ref={messagesRef} style={{ height: 'calc(100vh - 200px)' }}>
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.sender}`}>
                <div className="message-bubble">
                  {message.text}
                  {message.options && (
                    <div className="message-options">
                      {message.options.map((option, index) => (
                        <button
                          key={index}
                          className="option-btn"
                          onClick={() => handleOptionClick(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message assistant">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Escribe tu mensaje..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isTyping}
              />
              <button 
                className="btn btn-primary" 
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
              >
                <i className="bi bi-send"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default ChatWidget;