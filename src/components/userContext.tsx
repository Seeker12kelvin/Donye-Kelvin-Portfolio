import { createContext, RefObject } from "react"

export interface UserContextType {
  // displayProgress: number
  // setDisplayProgress: React.Dispatch<React.SetStateAction<number>>
  // opacity: number,
  // modal: boolean,
  // setModal: React.Dispatch<React.SetStateAction<boolean>>,
  // selectedImage: string | undefined,
  // setSelectedImage: React.Dispatch<React.SetStateAction<string | undefined>>,
  // payUp: (image: string | undefined) => void,
  // contactModal: boolean,
  // setContactModal: React.Dispatch<React.SetStateAction<boolean>>,
  handleMoving: () => void,
  audioRef: RefObject<HTMLAudioElement | null>,
  mainRef: RefObject<HTMLElement | null>
  linkRef: RefObject<HTMLDivElement | null>
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export default UserContext