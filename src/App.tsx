import React, { useState, useEffect, useRef } from "react";
import { 
  BODY_ELEMENTS, 
  BODY_SYSTEMS, 
  DAY_PLANS 
} from "./data";
import { 
  BodyElement, 
  BodySystem, 
  DayPlan, 
  ChatMessage 
} from "./types";
import { 
  FrankBanner 
} from "./components/FrankBanner";
import { 
  Plate3x1Simulator 
} from "./components/Plate3x1Simulator";
import { 
  WaterCalculator 
} from "./components/WaterCalculator";
import { 
  WeeklyMenu3x1 
} from "./components/WeeklyMenu3x1";
import { 
  SupplementsView 
} from "./components/SupplementsView";
import { 
  Calendar, 
  Layers, 
  MessageSquare, 
  Send, 
  RotateCcw, 
  Info, 
  ShoppingBag, 
  Utensils, 
  Droplet, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  BookOpen,
  Award
} from "lucide-react";

export default function App() {
  // State management
  const [activeTab, setActiveTab] = useState<"dieta3x1" | "calendar" | "elements" | "suplementos">("dieta3x1");
  const [selectedDay, setSelectedDay] = useState<DayPlan>(DAY_PLANS[0]);
  const [searchElementQuery, setSearchElementQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [selectedSystem, setSelectedSystem] = useState<BodySystem | null>(BODY_SYSTEMS[0]);
  const [selectedElement, setSelectedElement] = useState<BodyElement | null>(BODY_ELEMENTS[0]);
  
  // Shopping list state
  const [shoppingList, setShoppingList] = useState<string[]>([]);
  const [showShoppingModal, setShowShoppingModal] = useState(false);

  // Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "assistant",
      text: "¡Hola! Bienvenido al asistente de Metabolismo y Dieta 3x1 de Frank Suárez (Metabolismo TV / UNIMETAB). ¿Deseas consultar tu cálculo de agua diaria por peso, evaluar si un alimento es Tipo A (Amigo) o Tipo E (Enemigo), o revisar tu Menú Semanal 3x1?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Handle Chat submit
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    const originalInput = userInput;
    setUserInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: originalInput,
          history: chatMessages.map(msg => ({ sender: msg.sender, text: msg.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to reach server");
      }

      const data = await response.json();
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: "En la filosofía de Frank Suárez (Metabolismo TV), la clave para encender tu metabolismo es la hidratación adecuada (Peso/7 en kg = vasos de agua), 3/4 de alimentos Tipo A y magnesio/potasio. ¿Deseas revisar tu plato 3x1?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Add items to shopping cart
  const addIngredientsToCart = (ingredients: string[]) => {
    const uniqueIngredients = Array.from(new Set([...shoppingList, ...ingredients]));
    setShoppingList(uniqueIngredients);
    setShowShoppingModal(true);
  };

  const removeShoppingItem = (item: string) => {
    setShoppingList(prev => prev.filter(i => i !== item));
  };

  const clearShoppingList = () => {
    setShoppingList([]);
  };

  // Filtering elements for 26 elements view
  const filteredElements = BODY_ELEMENTS.filter(elem => {
    const matchesSearch = elem.name.toLowerCase().includes(searchElementQuery.toLowerCase()) || 
                          elem.description.toLowerCase().includes(searchElementQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || elem.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] font-sans antialiased flex flex-col selection:bg-emerald-500 selection:text-slate-900" id="main-app">
      
      {/* Top Header */}
      <header className="border-b-2 border-[#334155] bg-[#0F172A] sticky top-0 z-40 px-4 py-3 sm:px-6" id="header-main">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
              <h1 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white uppercase" id="app-title">
                Dieta 3x1 <span className="text-emerald-400">Frank Suárez</span>
              </h1>
            </div>
            <p className="text-xs text-[#94A3B8] font-mono mt-1">
              Universidad del Metabolismo (UNIMETAB) • <span className="text-emerald-400">Metabolismo TV</span>
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab("dieta3x1")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "dieta3x1" 
                  ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20" 
                  : "bg-[#1E293B] text-slate-300 hover:text-white border border-[#334155]"
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              Dieta 3x1 & Menú 7 Días
            </button>

            <button
              onClick={() => setActiveTab("suplementos")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "suplementos" 
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                  : "bg-[#1E293B] text-slate-300 hover:text-white border border-[#334155]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Suplementos & Sistema Nervioso
            </button>

            <button
              onClick={() => setActiveTab("calendar")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "calendar" 
                  ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20" 
                  : "bg-[#1E293B] text-slate-300 hover:text-white border border-[#334155]"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Planner Cromático
            </button>

            <button
              onClick={() => setActiveTab("elements")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "elements" 
                  ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20" 
                  : "bg-[#1E293B] text-slate-300 hover:text-white border border-[#334155]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              26 Elementos
            </button>

            {shoppingList.length > 0 && (
              <button
                onClick={() => setShowShoppingModal(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-black uppercase flex items-center gap-1 transition-all shadow-lg shadow-amber-500/20"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                ({shoppingList.length})
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-body">
        
        {/* Left Column (8/12): Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-6" id="main-panel">
          
          {/* TAB 1: Dieta 3x1 Frank Suárez */}
          {activeTab === "dieta3x1" && (
            <div className="space-y-8">
              <FrankBanner />
              <Plate3x1Simulator />
              <WaterCalculator />
              <WeeklyMenu3x1 onAddIngredientsToCart={addIngredientsToCart} />
            </div>
          )}

          {/* TAB 2: Suplementos & Sistema Nervioso */}
          {activeTab === "suplementos" && (
            <SupplementsView />
          )}

          {/* TAB 3: Planner Cromático 7 Colores */}
          {activeTab === "calendar" && (
            <div className="flex flex-col gap-6" id="view-calendar-section">
              <div className="bg-[#1E293B] border-l-4 border-sky-400 p-4 rounded-r shadow-md flex items-start gap-3">
                <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-[#F8FAFC]">Planner de Terapia Cromática:</span> Combina la Terapia de Color semanal con los principios del plato 3x1. Selecciona el día para ver los nutrientes y menú ajustado.
                </div>
              </div>

              {/* Day Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {DAY_PLANS.map((dayPlan) => {
                  const isSelected = selectedDay.day === dayPlan.day;
                  return (
                    <button
                      key={dayPlan.day}
                      onClick={() => setSelectedDay(dayPlan)}
                      style={{ borderTopColor: dayPlan.colorHex }}
                      className={`p-3 rounded-xl text-left transition-all relative overflow-hidden flex flex-col justify-between h-28 border-t-4 border ${
                        isSelected 
                          ? "bg-[#1E293B] border-sky-400 shadow-lg scale-[1.02]" 
                          : "bg-[#1E293B] border-[#334155] hover:bg-[#273549]"
                      }`}
                    >
                      <span className="text-[10px] font-mono text-slate-400 uppercase">{dayPlan.day}</span>
                      <span className="text-sm font-black text-white">{dayPlan.colorName}</span>
                    </button>
                  );
                })}
              </div>

              {/* Day Details */}
              <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-[#334155]">
                  <div>
                    <span className="text-xs font-mono text-sky-400 uppercase font-bold">Enfoque Cromático</span>
                    <h3 className="text-2xl font-black text-white">{selectedDay.day} - Menú {selectedDay.colorName}</h3>
                  </div>
                  <button
                    onClick={() => {
                      const dayIngredients = selectedDay.menu.flatMap(m => m.ingredients);
                      addIngredientsToCart(dayIngredients);
                    }}
                    className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-bold text-xs uppercase flex items-center gap-1.5 shadow"
                  >
                    <ShoppingBag className="w-4 h-4" /> Agregar Ingredientes
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedDay.menu.map((dish, i) => (
                    <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-[10px] uppercase font-mono bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded font-bold">
                        {dish.type}
                      </span>
                      <h4 className="text-sm font-bold text-white">{dish.name}</h4>
                      <p className="text-xs text-slate-300">{dish.preparation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Mapeo de 26 Elementos */}
          {activeTab === "elements" && (
            <div className="space-y-6">
              <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-sky-400" />
                  Mapeo Anatómico de los 26 Elementos Corporales
                </h3>
                <p className="text-xs text-slate-400">
                  Explora los 26 elementos (órganos, funciones y reguladores) y su equilibrio nutricional.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Buscar elemento o función..."
                    value={searchElementQuery}
                    onChange={(e) => setSearchElementQuery(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-sky-500"
                  />
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white outline-none"
                  >
                    <option value="all">Todas las Categorías</option>
                    <option value="organo">Órganos</option>
                    <option value="funcion">Funciones</option>
                    <option value="regulador">Reguladores</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {filteredElements.map((elem) => (
                    <div
                      key={elem.id}
                      onClick={() => setSelectedElement(elem)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedElement?.id === elem.id
                          ? "bg-sky-950/60 border-sky-500 text-white"
                          : "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold">{elem.name}</span>
                        <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          {elem.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{elem.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column (4/12): AI Assistant with Frank Suárez Knowledge */}
        <div className="lg:col-span-4 flex flex-col gap-6" id="side-panel">
          
          <div className="bg-[#1E293B] border-2 border-emerald-500/30 rounded-2xl flex flex-col h-[680px] shadow-2xl overflow-hidden sticky top-20">
            
            {/* Assistant Header */}
            <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                  <MessageSquare className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                    Asistente Metabolismo 3x1
                  </h3>
                  <p className="text-[10px] text-emerald-400 font-mono">
                    Enseñanza Frank Suárez • UNIMETAB
                  </p>
                </div>
              </div>

              <button
                onClick={() => setChatMessages([{
                  id: "init",
                  sender: "assistant",
                  text: "¡Hola! Bienvenido al asistente de Metabolismo y Dieta 3x1 de Frank Suárez (Metabolismo TV / UNIMETAB). ¿Deseas consultar tu cálculo de agua diaria por peso, evaluar si un alimento es Tipo A (Amigo) o Tipo E (Enemigo), o revisar tu Menú Semanal 3x1?",
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }])}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                title="Reiniciar conversación"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60 text-xs">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[88%] leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-emerald-500 text-slate-950 font-medium rounded-br-none shadow"
                        : "bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none whitespace-pre-wrap"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex items-center gap-2 text-emerald-400 p-2 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Consultando base de conocimientos de Frank Suárez...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="p-2 bg-slate-900 border-t border-slate-800 flex flex-wrap gap-1">
              <button
                onClick={() => setUserInput("¿Cuántos vasos de agua debo tomar si peso 70 kg?")}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-lg border border-slate-700"
              >
                💧 ¿Agua para 70kg?
              </button>
              <button
                onClick={() => setUserInput("¿Qué alimentos son Tipo A y cuáles Tipo E?")}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-lg border border-slate-700"
              >
                🥗 ¿Tipo A vs Tipo E?
              </button>
              <button
                onClick={() => setUserInput("¿Para qué sirve el citrato de magnesio y potasio?")}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded-lg border border-slate-700"
              >
                ✨ Magnesio y Potasio
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder="Pregunta sobre tu metabolismo..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={isChatLoading || !userInput.trim()}
                className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition-all flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#334155] bg-slate-950 p-4 text-center text-xs text-slate-500 font-mono" id="app-footer">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Homenaje Educativo a Frank Suárez • Metabolismo TV & UNIMETAB</span>
          <div className="flex gap-4 text-emerald-400 font-bold">
            <a href="https://www.youtube.com/@MetabolismoTV" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Metabolismo TV
            </a>
            <a href="https://www.youtube.com/@Dietasymasconem" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Dietasymásconem
            </a>
          </div>
        </div>
      </footer>

      {/* Shopping List Modal */}
      {showShoppingModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E293B] border border-[#334155] max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="bg-slate-900 p-4 border-b border-[#334155] flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShoppingBag className="w-5 h-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Lista de Compras 3x1 ({shoppingList.length} ítems)
                </h3>
              </div>
              <button 
                onClick={() => setShowShoppingModal(false)}
                className="text-slate-400 hover:text-white text-xs font-mono font-bold uppercase px-2 py-1"
              >
                Cerrar
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex flex-col gap-2">
              <p className="text-xs text-slate-400 mb-2">
                Ingredientes necesarios para preparar tu menú. Recuerda mantener la proporción de 3/4 Alimentos Tipo A y 1/4 Alimentos Tipo E:
              </p>

              {shoppingList.length === 0 ? (
                <div className="text-center p-8 text-slate-500 text-xs">
                  La lista de compras está vacía. Agrega ingredientes usando el menú semanal.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {shoppingList.map((item, index) => (
                    <div 
                      key={index} 
                      className="bg-slate-900 p-2.5 rounded-xl border border-[#334155] flex items-center justify-between group"
                    >
                      <span className="text-xs text-slate-300 font-medium">{item}</span>
                      <button 
                        onClick={() => removeShoppingItem(item)}
                        className="text-red-400 hover:text-red-300 text-[10px] font-semibold opacity-60 hover:opacity-100 transition-opacity"
                      >
                        Eliminar
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-slate-900 p-3 border-t border-[#334155] flex justify-between gap-3">
              <button 
                onClick={clearShoppingList}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-300 text-xs rounded-xl font-semibold transition-colors"
              >
                Vaciar Lista
              </button>
              <button 
                onClick={() => setShowShoppingModal(false)}
                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs rounded-xl font-bold uppercase transition-colors"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
