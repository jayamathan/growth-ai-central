import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCRM } from '@/hooks/useCRM';
import { CRMContact } from '@/types/crm';
import { Search, User, Building, Globe, Sparkles, ExternalLink } from 'lucide-react';

export const ContactEnrichment = () => {
  const { contacts, enrichContact, loading, filterContacts } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState('all');
  const [selectedContact, setSelectedContact] = useState<CRMContact | null>(null);

  const filteredContacts = filterContacts({
    tier: filterTier !== 'all' ? filterTier : undefined,
    searchTerm: searchTerm || undefined,
  });

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getEnrichmentScore = (contact: CRMContact) => {
    const fields = [
      contact.firstName,
      contact.lastName,
      contact.email,
      contact.company,
      contact.jobTitle,
      contact.industry,
      contact.phone,
      contact.website,
      contact.address,
      contact.socialProfiles?.linkedin,
    ];
    
    const filledFields = fields.filter(field => field && field !== '').length;
    return Math.round((filledFields / fields.length) * 100);
  };

  const mockEnrichmentData = {
    company: {
      name: 'TechCorp Inc.',
      industry: 'Software Development',
      size: '500-1000',
      revenue: '$50M-100M',
      website: 'https://techcorp.com',
    },
    social: {
      linkedin: 'https://linkedin.com/in/sarah-johnson',
      twitter: 'https://twitter.com/sarah_j_tech',
    },
    demographics: {
      age: 34,
      location: 'San Francisco, CA',
      interests: ['Technology', 'Marketing', 'AI/ML'],
    },
    technographics: {
      tools: ['HubSpot', 'Salesforce', 'Google Analytics'],
      platforms: ['AWS', 'Microsoft 365'],
      budget: '$50k-100k',
    },
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-primary" />
            Contact Enrichment
          </CardTitle>
          <CardDescription>
            Enhance your contact profiles with AI-powered data enrichment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterTier} onValueChange={setFilterTier}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Filter by tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                <SelectItem value="hot">Hot</SelectItem>
                <SelectItem value="warm">Warm</SelectItem>
                <SelectItem value="cold">Cold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contacts</CardTitle>
            <CardDescription>
              Select a contact to view enrichment options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <div className="space-y-3">
                {filteredContacts.map((contact) => {
                  const enrichmentScore = getEnrichmentScore(contact);
                  
                  return (
                    <div
                      key={contact.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedContact?.id === contact.id
                          ? 'bg-primary/5 border-primary'
                          : 'hover:bg-muted/50'
                      }`}
                      onClick={() => setSelectedContact(contact)}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="" alt={contact.firstName} />
                          <AvatarFallback>
                            {getInitials(contact.firstName, contact.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium truncate">
                              {contact.firstName} {contact.lastName}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline" className="text-xs">
                                {enrichmentScore}% complete
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-muted-foreground truncate">
                              {contact.email}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-2">
                              {contact.company && (
                                <Badge variant="secondary" className="text-xs">
                                  {contact.company}
                                </Badge>
                              )}
                            </div>
                            <Progress value={enrichmentScore} className="w-16 h-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Contact Details and Enrichment */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {selectedContact ? 'Contact Details' : 'Select a Contact'}
            </CardTitle>
            <CardDescription>
              {selectedContact ? 'View and enrich contact information' : 'Choose a contact to view enrichment options'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedContact ? (
              <Tabs defaultValue="profile" className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="enrichment">Enrichment</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src="" alt={selectedContact.firstName} />
                        <AvatarFallback className="text-lg">
                          {getInitials(selectedContact.firstName, selectedContact.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-medium">
                          {selectedContact.firstName} {selectedContact.lastName}
                        </h3>
                        <p className="text-muted-foreground">{selectedContact.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="capitalize">
                            {selectedContact.lifecycleStage.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Contact Info</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{selectedContact.jobTitle || 'No job title'}</span>
                          </div>
                          <div className="flex items-center">
                            <Building className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{selectedContact.company || 'No company'}</span>
                          </div>
                          <div className="flex items-center">
                            <Globe className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{selectedContact.industry || 'No industry'}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Tags & Segments</h4>
                        <div className="flex flex-wrap gap-1">
                          {selectedContact.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {selectedContact.segments.map(segment => (
                            <Badge key={segment} variant="outline" className="text-xs">
                              {segment}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="enrichment" className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Profile Completeness</h4>
                        <p className="text-sm text-muted-foreground">
                          {getEnrichmentScore(selectedContact)}% complete
                        </p>
                      </div>
                      <Button
                        onClick={() => enrichContact(selectedContact.id)}
                        disabled={loading}
                        size="sm"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        {loading ? 'Enriching...' : 'Enrich Profile'}
                      </Button>
                    </div>

                    <Progress value={getEnrichmentScore(selectedContact)} className="w-full" />

                    <div className="space-y-3">
                      <h4 className="font-medium">Available Enrichment Data</h4>
                      
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <h5 className="font-medium text-sm">Company Information</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>• Industry: {mockEnrichmentData.company.industry}</p>
                          <p>• Company Size: {mockEnrichmentData.company.size}</p>
                          <p>• Revenue: {mockEnrichmentData.company.revenue}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-muted/50 rounded-lg">
                        <h5 className="font-medium text-sm">Social Profiles</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>• LinkedIn profile found</p>
                          <p>• Twitter profile found</p>
                          <p>• Professional network activity</p>
                        </div>
                      </div>

                      <div className="p-3 bg-muted/50 rounded-lg">
                        <h5 className="font-medium text-sm">Demographics</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>• Location: {mockEnrichmentData.demographics.location}</p>
                          <p>• Age range: 30-40</p>
                          <p>• Interests: {mockEnrichmentData.demographics.interests.join(', ')}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-muted/50 rounded-lg">
                        <h5 className="font-medium text-sm">Technographics</h5>
                        <div className="text-xs text-muted-foreground mt-1 space-y-1">
                          <p>• Tools: {mockEnrichmentData.technographics.tools.join(', ')}</p>
                          <p>• Platforms: {mockEnrichmentData.technographics.platforms.join(', ')}</p>
                          <p>• Budget range: {mockEnrichmentData.technographics.budget}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select a contact to view enrichment options</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};