import React, { useState } from 'react'
import { MessageSquare, Copy, Crown, Check } from 'lucide-react'

const ScriptButton = ({ 
  variant, 
  subscriptionStatus, 
  onUpgrade, 
  generateContent,
  generateScript,
  loading,
  currentState 
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [customScript, setCustomScript] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const isSpanish = variant === 'spanish'
  const isPremiumRequired = isSpanish && subscriptionStatus === 'free'

  const scripts = {
    english: {
      title: 'English Scripts',
      scenarios: {
        traffic: {
          title: 'Traffic Stop',
          script: '"Officer, I\'m going to remain silent. I do not consent to any searches. Am I free to go?"'
        },
        doorstep: {
          title: 'At Your Door',
          script: '"I do not consent to you entering my home. I\'m exercising my right to remain silent. Please provide a warrant if you need to enter."'
        },
        questioning: {
          title: 'Police Questioning',
          script: '"I\'m invoking my right to remain silent and I want a lawyer present before answering any questions."'
        }
      }
    },
    spanish: {
      title: 'Guiones en Español',
      scenarios: {
        traffic: {
          title: 'Parada de Tráfico',
          script: '"Oficial, voy a permanecer en silencio. No consiento a ningún registro. ¿Puedo irme?"'
        },
        doorstep: {
          title: 'En Su Puerta',
          script: '"No consiento que entren a mi casa. Estoy ejerciendo mi derecho a permanecer en silencio. Por favor proporcione una orden judicial si necesita entrar."'
        },
        questioning: {
          title: 'Interrogatorio Policial',
          script: '"Estoy invocando mi derecho a permanecer en silencio y quiero un abogado presente antes de responder cualquier pregunta."'
        }
      }
    }
  }

  const currentScripts = scripts[variant]

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const generateCustomScript = async () => {
    if (subscriptionStatus === 'free') {
      onUpgrade()
      return
    }

    setIsGenerating(true)
    try {
      let content
      
      if (generateScript) {
        // Use enhanced script generator if available
        const language = isSpanish ? 'spanish' : 'english'
        content = await generateScript(language, currentState)
      } else {
        // Fallback to general content generator
        const prompt = `Generate a customized ${isSpanish ? 'Spanish' : 'English'} script for police interactions${currentState ? ` in ${currentState}` : ''} that covers:
        1. Asserting right to remain silent
        2. Refusing consent to searches
        3. Asking if free to leave
        4. Requesting a lawyer
        
        Make it polite but firm, and ${isSpanish ? 'in proper Spanish' : 'in clear English'}.`
        
        content = await generateContent(prompt)
      }
      
      setCustomScript(content)
    } catch (error) {
      console.error('Error generating custom script:', error)
      setCustomScript('Error generating custom script. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  if (isPremiumRequired) {
    return (
      <div className="card">
        <div className="text-center">
          <Crown className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-white mb-2">
            Spanish Scripts
          </h3>
          <p className="text-white/60 mb-4">
            Access Spanish translations and bilingual support with Premium
          </p>
          <button
            onClick={onUpgrade}
            className="btn-primary"
          >
            Upgrade to Premium
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <MessageSquare className="w-5 h-5 text-accent mr-2" />
          <h3 className="text-lg font-semibold text-white">
            {currentScripts.title}
          </h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-accent hover:text-accent/80 text-sm font-medium"
        >
          {isExpanded ? 'Collapse' : 'View All'}
        </button>
      </div>

      <div className="space-y-4">
        {Object.entries(currentScripts.scenarios).map(([key, scenario], index) => (
          <div 
            key={key}
            className={`${!isExpanded && index > 0 ? 'hidden' : ''}`}
          >
            <div className="bg-bg rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-white text-sm">
                  {scenario.title}
                </h4>
                <button
                  onClick={() => handleCopy(scenario.script)}
                  className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                {scenario.script}
              </p>
            </div>
          </div>
        ))}

        {subscriptionStatus === 'premium' && (
          <div className="bg-bg rounded-md p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-white text-sm flex items-center">
                <Crown className="w-4 h-4 mr-2 text-yellow-400" />
                Custom Script Generator
              </h4>
              <button
                onClick={generateCustomScript}
                disabled={isGenerating}
                className="btn-primary text-sm"
              >
                {isGenerating ? 'Generating...' : 'Generate'}
              </button>
            </div>
            {customScript && (
              <div className="mt-3 p-3 bg-primary/10 border border-primary/20 rounded-md">
                <p className="text-white/80 text-sm leading-relaxed">
                  {customScript}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="text-xs text-white/40">
          💡 Practice these phrases beforehand. Stay calm and speak clearly.
        </p>
      </div>
    </div>
  )
}

export default ScriptButton
