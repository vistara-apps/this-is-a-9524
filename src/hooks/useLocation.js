import { useState, useEffect } from 'react'

export const useLocation = () => {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getLocation = () => {
      if (!navigator.geolocation) {
        setError('Geolocation is not supported by this browser.')
        setLoading(false)
        return
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords
            
            // Mock reverse geocoding - in production, use a real service
            const mockStates = [
              'California', 'New York', 'Texas', 'Florida', 'Illinois',
              'Pennsylvania', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'
            ]
            const randomState = mockStates[Math.floor(Math.random() * mockStates.length)]
            
            setLocation({
              latitude,
              longitude,
              state: randomState
            })
          } catch (err) {
            setError('Failed to get location details')
          } finally {
            setLoading(false)
          }
        },
        (err) => {
          setError(err.message)
          setLoading(false)
          // Set default location
          setLocation({ state: 'California' })
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      )
    }

    getLocation()
  }, [])

  return { location, loading, error }
}