import styled from "styled-components"
import { Eyebrow } from "@/components/core/Eyebrow"

type AccountDetailProps = {
    label: string,
    value: string,
    editLabel: string,
    onRequestEdit: () => void
}

export const AccountDetail = ({ label, value, editLabel, onRequestEdit }: AccountDetailProps) => {
    return (
        <Background>
            <Content>
                <Eyebrow label={label} />
                <Value>{value}</Value>
            </Content>
            <EditButton
                type="button"
                onClick={() => onRequestEdit()}
            >
                {editLabel}
            </EditButton>
        </Background>
    )
}

const Background = styled.div`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    gap: var(--medium-spacing);
    padding-top: var(--medium-spacing);
    padding-bottom: var(--medium-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);
`

const Content = styled.div`
    flex: 1;
    min-width: 0;
`

const Value = styled.p`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);
    overflow-wrap: break-word;
`

const EditButton = styled.button`
    height: var(--field-size);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);
`