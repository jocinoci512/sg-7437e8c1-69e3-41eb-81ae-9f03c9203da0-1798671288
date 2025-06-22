import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Mail, MessageSquare, Search, Filter, Eye, Archive, Trash2, Reply } from "lucide-react";

interface Message {
  id: string;
  type: "contact" | "scam_report" | "support";
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  status: "new" | "read" | "replied" | "archived";
  priority: "low" | "medium" | "high";
  location?: string;
}

const mockMessages: Message[] = [
  {
    id: "msg_001",
    type: "scam_report",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    subject: "Urgent: Romance Scam - Lost $50,000",
    message: "I was contacted on a dating app by someone claiming to be a military officer. After months of communication, they convinced me to invest in a cryptocurrency platform. I've lost $50,000 and need help recovering my funds.",
    timestamp: "2024-01-15T10:30:00Z",
    status: "new",
    priority: "high",
    location: "New York, USA"
  },
  {
    id: "msg_002",
    type: "contact",
    name: "Michael Chen",
    email: "m.chen@company.com",
    subject: "AML Compliance Solutions Inquiry",
    message: "Our financial institution is looking for comprehensive AML compliance solutions for cryptocurrency transactions. We handle approximately $2M in crypto transactions monthly and need robust monitoring tools.",
    timestamp: "2024-01-15T09:15:00Z",
    status: "read",
    priority: "medium",
    location: "London, UK"
  },
  {
    id: "msg_003",
    type: "scam_report",
    name: "Robert Williams",
    email: "r.williams@email.com",
    subject: "Investment Scam - Fake Trading Platform",
    message: "I invested $25,000 in what I thought was a legitimate cryptocurrency trading platform. The website looked professional and showed fake profits. When I tried to withdraw, they asked for more fees. The site has now disappeared.",
    timestamp: "2024-01-14T16:45:00Z",
    status: "replied",
    priority: "high",
    location: "Berlin, Germany"
  },
  {
    id: "msg_004",
    type: "support",
    name: "Emma Davis",
    email: "emma.davis@email.com",
    subject: "Question about Blockchain Forensics",
    message: "I'm a journalist writing an article about cryptocurrency crime. Could you provide some insights about how blockchain forensics helps in tracking stolen funds?",
    timestamp: "2024-01-14T14:20:00Z",
    status: "new",
    priority: "low",
    location: "Toronto, Canada"
  },
  {
    id: "msg_005",
    type: "scam_report",
    name: "James Thompson",
    email: "j.thompson@email.com",
    subject: "Government Impersonation Scam",
    message: "I received calls from someone claiming to be from the IRS saying I owed taxes and needed to pay immediately in Bitcoin. I unfortunately sent $8,000 before realizing it was a scam.",
    timestamp: "2024-01-13T11:30:00Z",
    status: "read",
    priority: "medium",
    location: "Texas, USA"
  }
];

export default function MessagesSection() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const filteredMessages = messages.filter(message =>
    message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-800";
      case "read": return "bg-yellow-100 text-yellow-800";
      case "replied": return "bg-green-100 text-green-800";
      case "archived": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-orange-100 text-orange-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "scam_report": return "🚨";
      case "contact": return "💼";
      case "support": return "❓";
      default: return "📧";
    }
  };

  const markAsRead = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, status: "read" as const } : msg
    ));
  };

  const messageStats = {
    total: messages.length,
    new: messages.filter(m => m.status === "new").length,
    scamReports: messages.filter(m => m.type === "scam_report").length,
    highPriority: messages.filter(m => m.priority === "high").length
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Messages</p>
                <p className="text-2xl font-bold text-slate-900">{messageStats.total}</p>
              </div>
              <Mail className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">New Messages</p>
                <p className="text-2xl font-bold text-blue-600">{messageStats.new}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Scam Reports</p>
                <p className="text-2xl font-bold text-red-600">{messageStats.scamReports}</p>
              </div>
              <div className="text-2xl">🚨</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">High Priority</p>
                <p className="text-2xl font-bold text-orange-600">{messageStats.highPriority}</p>
              </div>
              <div className="text-2xl">⚡</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Messages & Communications
          </CardTitle>
          <CardDescription>
            View and manage all emails and messages sent from your website
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search messages by name, email, or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>

          {/* Messages Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMessages.map((message) => (
                  <TableRow key={message.id} className={message.status === "new" ? "bg-blue-50" : ""}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getTypeIcon(message.type)}</span>
                        <span className="text-sm capitalize">{message.type.replace("_", " ")}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{message.name}</p>
                        <p className="text-sm text-slate-600">{message.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium truncate max-w-xs">{message.subject}</p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600">{message.location}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(message.priority)}>
                        {message.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(message.status)}>
                        {message.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600">
                        {new Date(message.timestamp).toLocaleDateString()}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => {
                                setSelectedMessage(message);
                                if (message.status === "new") {
                                  markAsRead(message.id);
                                }
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <span className="text-lg">{getTypeIcon(message.type)}</span>
                                {message.subject}
                              </DialogTitle>
                              <DialogDescription>
                                From {message.name} ({message.email}) • {message.location}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="flex gap-2">
                                <Badge className={getPriorityColor(message.priority)}>
                                  {message.priority} priority
                                </Badge>
                                <Badge className={getStatusColor(message.status)}>
                                  {message.status}
                                </Badge>
                              </div>
                              <div className="bg-slate-50 p-4 rounded-lg">
                                <p className="whitespace-pre-wrap">{message.message}</p>
                              </div>
                              <div className="flex gap-2">
                                <Button className="flex items-center gap-2">
                                  <Reply className="h-4 w-4" />
                                  Reply
                                </Button>
                                <Button variant="outline" className="flex items-center gap-2">
                                  <Archive className="h-4 w-4" />
                                  Archive
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="sm">
                          <Archive className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}