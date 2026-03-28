import React from 'react'
import AllData from '../_components/AllData'

export default async function page() {
  return (
    <div>
      <AllData route="news" slug="news" />
    </div>
  )
}
