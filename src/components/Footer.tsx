import React from 'react'
import styled from 'styled-components'

const SiteFooter = styled.footer`
  background: transparent;
  padding: 18px 0;
  color: rgba(15,23,42,0.6);
`

const Content = styled.div.attrs({ className: 'container' })`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
`

export default function Footer() {
  return (
    <SiteFooter>
      <Content>
        <small>© {new Date().getFullYear()} Baseline. All rights reserved.</small>
      </Content>
    </SiteFooter>
  )
}
