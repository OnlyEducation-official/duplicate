import React from 'react'
import AllData from '../_components/AllData'

export default async function page() {
  return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AllData route="articles" slug="articles"/>
      </div>
  )
}
