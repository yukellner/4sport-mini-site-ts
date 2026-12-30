import { useEffect } from "react"
import { HeaderTitle } from "../../components/HeaderTitle"
import { CustomPageModel } from "../../models/custom.page.model"
import { IEvent } from "../../models/Event"

export const Info: React.FC<{ event: IEvent,custom: CustomPageModel,  pageHeader: Function }> = ({ event, pageHeader, custom }) => {
    useEffect(() => {
        pageHeader("info")
    }, [])

    return (
        <div className="min-height">
            <HeaderTitle titleText={custom.name} />
            <div className="container section--tight main-info">
                {custom.content && <div className="info-content">{custom.content}</div>}
                {custom.images?.map((image, index) =>
                    <div key={image} className={index % 2 ? 'img-top' : 'img-bottom'}>
                        <img src={image} alt="" />
                    </div>
                )}
            </div>
        </div>
    )
}