import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { addTicket, getTickets, initializeTickets, type Ticket } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export const Support = () => {
  const [priority, setPriority] = useState<Ticket['priority']>('Medium');
  const [category, setCategory] = useState<Ticket['category']>('Tracking Issue');
  const [description, setDescription] = useState('');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    initializeTickets();
    setTickets(getTickets());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please provide a description'
      });
      return;
    }

    const newTicket = addTicket({ priority, category, description });
    setTickets([newTicket, ...tickets]);
    
    toast({
      title: 'Ticket created!',
      description: `Your ticket ${newTicket.id} has been submitted`
    });

    // Reset form
    setDescription('');
    setPriority('Medium');
    setCategory('Tracking Issue');
  };

  const getPriorityColor = (priority: Ticket['priority']) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-blue-500';
    }
  };

  const getStatusIcon = (status: Ticket['status']) => {
    switch (status) {
      case 'Open': return <AlertCircle className="h-4 w-4" />;
      case 'In Progress': return <Clock className="h-4 w-4" />;
      case 'Resolved': return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: Ticket['status']) => {
    switch (status) {
      case 'Open': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'In Progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Resolved': return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Support Center</h1>
        <p className="text-lg text-muted-foreground">
          Submit a ticket and track your support requests
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Submit Ticket Form */}
        <Card>
          <CardHeader>
            <CardTitle>Submit Support Ticket</CardTitle>
            <CardDescription>We'll get back to you as soon as possible</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="priority">Priority Level</Label>
                <Select value={priority} onValueChange={(v) => setPriority(v as Ticket['priority'])}>
                  <SelectTrigger id="priority" className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Urgent">Urgent - Immediate attention needed</SelectItem>
                    <SelectItem value="Medium">Medium - Important but not critical</SelectItem>
                    <SelectItem value="Low">Low - General inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="category">Issue Category</Label>
                <Select value={category} onValueChange={(v) => setCategory(v as Ticket['category'])}>
                  <SelectTrigger id="category" className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tracking Issue">Tracking Issue</SelectItem>
                    <SelectItem value="Delivery Problem">Delivery Problem</SelectItem>
                    <SelectItem value="Billing">Billing</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Please describe your issue in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" className="w-full">
                Submit Ticket
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Tickets</CardTitle>
            <CardDescription>Your latest 5 support requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tickets.slice(0, 5).map((ticket) => (
                <div key={ticket.id} className="border rounded-lg p-4 hover:border-primary transition">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{ticket.id}</span>
                      <Badge className={getPriorityColor(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                    </div>
                    <Badge variant="outline" className={getStatusColor(ticket.status)}>
                      {getStatusIcon(ticket.status)}
                      <span className="ml-1.5">{ticket.status}</span>
                    </Badge>
                  </div>
                  
                  <div className="text-sm text-muted-foreground mb-2">
                    {ticket.category}
                  </div>
                  
                  <p className="text-sm line-clamp-2">
                    {ticket.description}
                  </p>
                  
                  <div className="text-xs text-muted-foreground mt-3">
                    {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}

              {tickets.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No tickets submitted yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
