import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container } from 'react-bootstrap'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')
  return <Container>Search results for: {query}</Container>
}

export default Search