import React from 'react'
import { useParams } from 'react-router-dom'
import { Container } from 'react-bootstrap'

const CommunityPage = () => {
  const { slug } = useParams()
  return <Container>Community: {slug}</Container>
}

export default CommunityPage