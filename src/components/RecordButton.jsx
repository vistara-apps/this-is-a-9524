import React, { useState, useRef } from 'react'
import { Mic, MicOff, Square, Play, Pause, Crown } from 'lucide-react'

const RecordButton = ({ 
  isRecording, 
  onToggleRecording, 
  subscriptionStatus, 
  onUpgrade 
}) => {
  const [recordingTime, setRecordingTime] = useState(0)
  const [recordings, setRecordings] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const intervalRef = useRef(null)

  const startRecording = () => {
    if (subscriptionStatus === 'free' && recordings.length >= 1) {
      onUpgrade()
      return
    }

    onToggleRecording(true)
    setRecordingTime(0)
    
    // Start timer
    intervalRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1)
    }, 1000)

    // Simulate browser recording API
    console.log('Recording started...')
  }

  const stopRecording = () => {
    onToggleRecording(false)
    clearInterval(intervalRef.current)

    // Simulate saving recording
    const newRecording = {
      id: Date.now(),
      duration: recordingTime,
      timestamp: new Date(),
      url: `recording_${Date.now()}.webm` // Mock URL
    }

    setRecordings(prev => [newRecording, ...prev])
    setRecordingTime(0)
    console.log('Recording saved:', newRecording)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <Mic className="w-5 h-5 text-accent mr-2" />
        <h3 className="text-lg font-semibold text-white">Quick Record</h3>
      </div>

      <div className="space-y-4">
        {/* Record Button */}
        <div className="text-center">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                : 'bg-accent hover:bg-accent/90'
            }`}
          >
            {isRecording ? (
              <Square className="w-8 h-8 text-white" />
            ) : (
              <Mic className="w-8 h-8 text-white" />
            )}
          </button>
          
          {isRecording && (
            <div className="mt-3">
              <div className="text-red-400 font-mono text-lg">
                {formatTime(recordingTime)}
              </div>
              <div className="text-white/60 text-sm">Recording...</div>
            </div>
          )}
        </div>

        {/* Recording Instructions */}
        {!isRecording && recordings.length === 0 && (
          <div className="bg-bg rounded-md p-4">
            <h4 className="font-medium text-white mb-2 text-sm">
              How to Record Safely:
            </h4>
            <ul className="text-white/80 text-sm space-y-1">
              <li>• Keep phone visible and stable</li>
              <li>• Announce you're recording (if legal)</li>
              <li>• Stay calm and don't interfere</li>
              <li>• Recording is your right in public spaces</li>
            </ul>
          </div>
        )}

        {/* Recordings List */}
        {recordings.length > 0 && (
          <div className="bg-bg rounded-md p-4">
            <h4 className="font-medium text-white mb-3 text-sm">
              Saved Recordings
            </h4>
            <div className="space-y-3">
              {recordings.map((recording, index) => (
                <div 
                  key={recording.id}
                  className="flex items-center justify-between p-3 bg-surface rounded-md"
                >
                  <div>
                    <div className="text-white/80 text-sm">
                      Recording {recordings.length - index}
                    </div>
                    <div className="text-white/60 text-xs">
                      {formatDate(recording.timestamp)} • {formatTime(recording.duration)}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-md text-white/60 hover:text-white hover:bg-white/10"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </button>
                    {index === 0 && subscriptionStatus === 'free' && (
                      <Crown className="w-4 h-4 text-yellow-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {subscriptionStatus === 'free' && recordings.length >= 1 && (
              <div className="mt-3 pt-3 border-t border-white/10">
                <button
                  onClick={onUpgrade}
                  className="text-accent hover:text-accent/80 text-sm font-medium"
                >
                  Upgrade for unlimited recordings →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Legal Notice */}
        <div className="text-xs text-white/40">
          📱 Recording laws vary by state. Know your local recording rights before use.
        </div>
      </div>
    </div>
  )
}

export default RecordButton