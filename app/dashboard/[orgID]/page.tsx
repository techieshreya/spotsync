
type OrganizationPageProps = {
    orgID: string
}
export default function OrganizationPage({params} : {params: OrganizationPageProps}) {
    return(
        <div className="border-2 border-dashed w-full border-black/50 flex flex-1 px-2 py-2">
            {params.orgID}
        </div>
    )
}