import { useEffect, useState } from 'react'
import type { FitnessClass } from '../types/Class'
import { getClasses } from '../services/classService'
import PageTitle from '../components/PageTitle'
import Card from '../components/Card'
import Message from '../components/Message'

function Classes() {
  const [classes, setClasses] = useState<FitnessClass[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadClasses() {
      try {
        const data = await getClasses()
        setClasses(data)
      } catch {
        setError('Unable to load fitness classes. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadClasses()
  }, [])

  return (
    <section>
      <PageTitle
        title="Fitness Classes"
        description="Explore our available fitness classes."
      />

      {loading && <Message text="Loading classes..." type="loading" />}

      {error && <Message text={error} type="error" />}

      {!loading && !error && classes.length === 0 && (
        <Message text="No fitness classes available." type="empty" />
      )}

      {!loading && !error && classes.length > 0 && (
        <div>
          {classes.map((fitnessClass) => (
            <Card key={fitnessClass.id} title={fitnessClass.name}>
              <p>{fitnessClass.description}</p>
              <p>Instructor: {fitnessClass.instructor}</p>
              <p>Category: {fitnessClass.category}</p>
              <p>Date: {fitnessClass.date}</p>
              <p>Time: {fitnessClass.time}</p>
              <p>Duration: {fitnessClass.duration} minutes</p>
              <p>Capacity: {fitnessClass.capacity}</p>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Classes