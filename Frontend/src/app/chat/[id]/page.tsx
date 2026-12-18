import { ChatForm } from "@/components/formComponents/chatform";
import { fetchChatHistory } from "@/utils/api";

export default async function Chat({params}: {params: Promise<{id: string}>}) {
    const { id } = await params;
    const chatHistory = await fetchChatHistory(id);
    return (
        <ChatForm chatHistory={chatHistory}/>
    );
}