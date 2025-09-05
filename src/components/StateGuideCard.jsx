import React, { useState, useEffect } from 'react'
import { MapPin, RefreshCw, Crown, ExternalLink } from 'lucide-react'

const StateGuideCard = ({ 
  state, 
  subscriptionStatus, 
  onUpgrade, 
  generateContent,
  generateStateGuide,
  loading,
  stateData 
}) => {
  const [guideContent, setGuideContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    loadStateGuide()
  }, [state, stateData])

  const loadStateGuide = async () => {
    // First try to use existing state data
    if (stateData && stateData.rightsGuideContent) {
      setGuideContent(stateData.rightsGuideContent)
      return
    }

    // Otherwise generate new content
    await generateStateGuideContent()
  }

  const generateStateGuideContent = async () => {
    setIsGenerating(true)
    try {
      let content
      
      if (generateStateGuide) {
        // Use enhanced state guide generator if available
        content = await generateStateGuide(state)
      } else {
        // Fallback to general content generator
        const prompt = `Generate a concise, mobile-friendly legal rights guide for police interactions specific to ${state}. Include:
        1. Key rights during traffic stops
        2. Search and seizure laws specific to ${state}
        3. ID requirements
        4. Recording rights
        5. What to do if arrested
        
        Keep it under 300 words, use bullet points, and make it actionable for citizens.`
        
        content = await generateContent(prompt)
      }
      
      setGuideContent(content)
    } catch (error) {
      console.error('Error generating state guide:', error)
      setGuideContent(`Error generating content for ${state}. Please try again.`)
    } finally {
      setIsGenerating(false)
    }
  }

  const defaultContent = `
**Your Rights in ${state}:**

• **Traffic Stops**: You must provide driver's license, registration, and proof of insurance when requested
• **Search Rights**: Police generally need a warrant or your consent to search your vehicle (exceptions apply)
• **ID Requirements**: ${state} ${['Arizona', 'Louisiana', 'Nevada', 'New Hampshire', 'New York'].includes(state) ? 'requires' : 'does not require'} you to carry ID at all times
• **Recording**: You have the right to record police interactions in public spaces
• **Questioning**: You have the right to remain silent beyond providing required identification
• **Arrest**: If arrested, clearly state you want a lawyer and remain silent

**Important**: Laws vary by situation. This is general guidance only.
  `.trim()

  const content = guideContent || defaultContent

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <MapPin className="w-5 h-5 text-accent mr-2" />
          <h3 className="text-xl font-semibold text-white">{state} Rights Guide</h3>
        </div>
        <button
          onClick={generateStateGuideContent}
          disabled={isGenerating || loading}
          className="p-2 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${(isGenerating || loading) ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="prose prose-invert max-w-none">
        {(isGenerating || loading) ? (
          <div className="space-y-3">
            <div className="h-4 bg-white/10 rounded animate-pulse"></div>
            <div className="h-4 bg-white/10 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-white/10 rounded animate-pulse w-1/2"></div>
            <div className="h-4 bg-white/10 rounded animate-pulse w-5/6"></div>
          </div>
        ) : (
          <div className="text-white/80 whitespace-pre-line text-sm leading-relaxed">
            {content}
          </div>
        )}
      </div>

      {subscriptionStatus === 'free' && (
        <div className="mt-6 p-4 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-md">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-white flex items-center">
                <Crown className="w-4 h-4 mr-2 text-yellow-400" />
                Get Premium for More
              </h4>
              <p className="text-sm text-white/60 mt-1">
                Detailed guides, case law references, and expert insights
              </p>
            </div>
            <button
              onClick={onUpgrade}
              className="btn-primary text-sm"
            >
              Upgrade
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="text-xs text-white/40">
          ⚠️ This is general information only and not legal advice. Consult an attorney for specific situations.
        </p>
      </div>
    </div>
  )
}

export default StateGuideCard
