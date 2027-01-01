"use client"
import { useContext, useState } from "react"
import styled from "styled-components"
import { UserContext } from "@/contexts/UserContext"
import { Title } from "@/components/core/Title"
import { Modal } from "@/components/core/Modal"
import { Alert } from "@/components/core/Alert"
import { UpdateNameForm } from "@/components/forms/UpdateNameForm"
import { UpdateEmailForm } from "@/components/forms/UpdateEmailForm"
import { UpdatePasswordForm } from "@/components/forms/UpdatePasswordForm"
import { AccountDetail } from "./AccountDetail"
import { LogoutButton } from "./LogoutButton"
import { AdminLink } from "./AdminLink"

export const Account = () => {
    const { user } = useContext(UserContext)
    const [nameModalOpen, setNameModalOpen] = useState(false)
    const [emailModalOpen, setEmailModalOpen] = useState(false)
    const [passwordModalOpen, setPasswordModalOpen] = useState(false)
    const [passwordAlertOpen, setPasswordAlertOpen] = useState(false)

    const handlePasswordSuccess = () => {
        setPasswordModalOpen(false)
        setPasswordAlertOpen(true)
    }

    if (!user) return

    return (
        <div>
            <Title label="Account" />
            <AccountDetail
                label="Name"
                value={`${user.name.first} ${user.name.last}`}
                editLabel="Edit Name"
                onRequestEdit={() => setNameModalOpen(true)}
            />
            <AccountDetail
                label="Email Address"
                value={user.email}
                editLabel="Edit Email"
                onRequestEdit={() => setEmailModalOpen(true)}
            />
            <AccountDetail
                label="Password"
                value="••••••••"
                editLabel="Change Password"
                onRequestEdit={() => setPasswordModalOpen(true)}
            />
            <Actions>
                <AdminLink />
                <LogoutButton />
            </Actions>
            <Modal heading="Edit Name" open={nameModalOpen} onRequestClose={() => setNameModalOpen(false)}>
                <UpdateNameForm onSuccess={() => setNameModalOpen(false)} />
            </Modal>
            <Modal heading="Edit Email" open={emailModalOpen} onRequestClose={() => setEmailModalOpen(false)}>
                <UpdateEmailForm onSuccess={() => setEmailModalOpen(false)} />
            </Modal>
            <Modal heading="Change Password" open={passwordModalOpen} onRequestClose={() => setPasswordModalOpen(false)}>
                <UpdatePasswordForm onSuccess={handlePasswordSuccess} />
            </Modal>
            <Alert
                open={passwordAlertOpen}
                message="Password updated"
                onRequestClose={() => setPasswordAlertOpen(false)}
            />
        </div>
    )
}

const Actions = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--medium-spacing);
    margin-top: var(--large-spacing);
`