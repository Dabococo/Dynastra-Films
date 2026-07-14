import { useParams, Navigate } from 'react-router-dom'
import RentalDetail from '../components/RentalDetail'
import { rentalCategories } from '../data/content'

export default function RentalDetailPage() {
  const { categoryId } = useParams()
  const exists = rentalCategories.some((c) => c.id === categoryId)
  if (!exists) return <Navigate to="/location" replace />
  return <RentalDetail categoryId={categoryId} />
}
