"use client"
import { ReactNode } from "react"
import styled from "styled-components"

type ModalProps = {
    heading: string,
    open: boolean,
    onRequestClose: () => void,
    children: ReactNode
}

export const Modal = ({ heading, open, onRequestClose, children }: ModalProps) => {
    return (
        <Overlay
            $open={open}
            onClick={() => onRequestClose()}
        >
            <Window onClick={(evt) => evt.stopPropagation()}>
                <Header>
                    <Heading>{heading}</Heading>
                    <CloseButton onClick={() => onRequestClose()}>Close</CloseButton>
                </Header>
                <ScrollContainer>
                    <ContentContainer>
                        {open ? children : null}
                    </ContentContainer>
                </ScrollContainer>
            </Window>
        </Overlay>
    )
}

const Overlay = styled.div<{ $open: boolean }>`
    display: ${({ $open }) => $open ? "-webkit-flex" : "none"};
    display: ${({ $open }) => $open ? "flex" : "none"};
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--translucent-black);
`

const Window = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    width: var(--modal-width);
    height: var(--modal-height);
    background-color: var(--black);
    border: var(--border-width) solid var(--dark-grey);
`

const Header = styled.header`
    display: -webkit-flex;
    display: flex;
    width: 100%;
    height: var(--field-size);
    border-bottom: var(--border-width) solid var(--dark-grey);
`

const Heading = styled.h5`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding-left: var(--large-spacing);
    padding-right: var(--large-spacing);
`

const CloseButton = styled.button`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    padding-left: var(--large-spacing);
    padding-right: var(--large-spacing);
    border-left: var(--border-width) solid var(--dark-grey);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
`

const ScrollContainer = styled.div`
    flex: 1;
    overflow: scroll;
`

const ContentContainer = styled.div`
    padding: var(--large-spacing);
`