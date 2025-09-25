import { useEffect, useState } from "react"; 
import { supabase } from "../utils/supabase/client";
import { Bell, LayoutPanelLeft, Trash2, CheckCircle, Mail, Phone, User, Calendar, MessageSquare, RefreshCw } from "lucide-react";
import LogoutButton from "../components/LogoutButton";
import { useScrollToHash } from "../hooks/useScrollToHash";

type Message = {
  id: number;
  name: string;
  email: string;
  phone: string;
  sujet: string;
  message: string;
  status: string;
  created_at: string;
};

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  useScrollToHash(10);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setMessages(data);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markAsRead = async (id: number) => {
    await supabase.from("contacts").update({ status: "read" }).eq("id", id);
    fetchMessages();
  };

  const deleteMessage = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce message ?")) return;

    const { error } = await supabase.from("contacts").delete().eq("id", id);
    if (!error) {
      setFeedback("Message supprimé avec succès.");
      fetchMessages();
    } else {
      setFeedback("Erreur lors de la suppression : " + error.message);
    }
    // Efface le message après 3 secondes
    setTimeout(() => setFeedback(null), 3000);
  };

  const unreadCount = messages.filter(msg => msg.status === "unread").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header Navigation */}
        <div
          id="messages"
          className="w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50 mb-8 overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-200/50 bg-gradient-to-r from-blue-600 to-indigo-600">
            <div className="flex space-x-1">
              <a
                href="/admin/dashboard#dashboard"
                className="relative group px-6 py-3 flex items-center text-white/80 hover:text-white transition-all duration-300 rounded-xl hover:bg-white/10"
              >
                <LayoutPanelLeft className="w-5 h-5" />
                <span className="ml-3 font-medium">Liste des propriétés</span>
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              <div className="relative px-6 py-3 flex items-center text-white bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <Bell className="w-5 h-5" />
                <span className="ml-3 font-medium">Liste des messages</span>
                {unreadCount > 0 && (
                  <span className="ml-2 px-3 py-1 text-xs font-bold text-white bg-red-500 rounded-full shadow-lg animate-pulse">
                    {unreadCount}
                  </span>
                )}
                <span className="absolute left-0 -bottom-1 h-0.5 bg-white w-full rounded-full"></span>
              </div>
            </div>
            <LogoutButton />
          </div>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">{messages.length}</span>
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                Contact Messages
              </h1>
              <p className="text-slate-600 mt-2 text-lg">
                Gérez vos messages de contact - <span className="font-semibold text-blue-600">{messages.length}</span> message{messages.length !== 1 ? 's' : ''} au total
              </p>
            </div>
          </div>
        </div>

        {/* Message de feedback */}
        {feedback && (
          <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 text-green-800 font-medium flex items-center space-x-3 shadow-lg backdrop-blur-sm">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg">{feedback}</span>
          </div>
        )}

        {/* Bouton Actualiser */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={fetchMessages}
            className="flex items-center px-5 py-2.5 text-sm text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            aria-label="Actualiser les messages"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Actualiser
          </button>
        </div>

        {/* Messages List */}
        <div className="space-y-6">
          {messages.length === 0 ? (
            <div className="text-center py-16 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/50">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <MessageSquare className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-3">Aucun message</h3>
              <p className="text-slate-500 text-lg">Aucun message de contact n'a été reçu pour le moment.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                  msg.status === "unread" 
                    ? "border-blue-300 ring-2 ring-blue-200/50 shadow-blue-100" 
                    : "border-slate-200/50 hover:border-slate-300/50"
                } overflow-hidden`}
              >
                {/* Status Bar */}
                <div className={`h-1 w-full ${
                  msg.status === "unread" 
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500" 
                    : "bg-gradient-to-r from-slate-300 to-slate-400"
                }`}></div>

                <div className="p-8">
                  {/* Header with Date and Actions */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full shadow-lg ${
                        msg.status === "unread" 
                          ? "bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse" 
                          : "bg-gradient-to-r from-slate-400 to-slate-500"
                      }`}></div>
                      <div className="flex items-center text-slate-600 text-sm bg-slate-50 px-4 py-2 rounded-full">
                        <Calendar className="w-4 h-4 mr-2 text-blue-500" />
                        {new Date(msg.created_at).toLocaleString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {msg.status === "unread" && (
                        <button
                          onClick={() => markAsRead(msg.id)}
                          className="flex items-center px-5 py-2.5 text-sm text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Marquer comme lu
                        </button>
                      )}
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="flex items-center px-5 py-2.5 text-sm text-white bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Supprimer
                      </button>
                    </div>
                  </div>

                  {/* Contact Info Grid */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-4">
                      <div className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-4">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Nom</p>
                          <p className="font-bold text-slate-800 text-lg">{msg.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                          <Mail className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Email</p>
                          <p className="font-semibold text-slate-700">{msg.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl border border-purple-100">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-500 rounded-full flex items-center justify-center mr-4">
                          <Phone className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Téléphone</p>
                          <p className="font-semibold text-slate-700">+{msg.phone}</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200 h-full">
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-wide mb-3">Sujet</p>
                        <p className="text-slate-800 font-bold text-xl leading-relaxed">{msg.sujet}</p>
                      </div>
                    </div>
                  </div>

                  {/* Message Content */}
                  <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200">
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wide mb-4">Message</p>
                    <p className="text-slate-800 leading-relaxed text-lg font-medium">{msg.message}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
