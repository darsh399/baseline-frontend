import React from 'react'
import styled from 'styled-components'

const Overlay = styled.div.attrs({ className: 'modal-overlay' })`
  position: fixed;
  inset: 0;
  background: rgba(2,6,23,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 60;
`

const Dialog = styled.div.attrs({ className: 'modal-dialog' })`
  background: #fff;
  border-radius: 8px;
  max-width: 720px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(2,6,23,0.3);
  overflow: hidden;
`

const Header = styled.div.attrs({ className: 'modal-header' })`
  display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #eef2f7;
`

const Body = styled.div.attrs({ className: 'modal-body' })`
  padding: 16px;
`

const Close = styled.button.attrs({ className: 'modal-close' })`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
`

export default function Modal({ open, title, children, onClose }: { open: boolean; title?: string; children?: React.ReactNode; onClose?: () => void }) {
  if (!open) return null
  return (
    <Overlay onClick={onClose}>
      <Dialog onClick={(e) => e.stopPropagation()}>
        {title && <Header><h3>{title}</h3><Close onClick={onClose}>×</Close></Header>}
        <Body>{children}</Body>
      </Dialog>
    </Overlay>
  )
}
