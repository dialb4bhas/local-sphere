# Privacy Policy & Data Retention

## Data Retention Policy

### Personal Data Categories

1. **Device Information**
   - Device IDs, push tokens, location data
   - Retention: 90 days from last activity
   - Purpose: Push notifications and location services

2. **Business Listings**
   - Listing content, location, contact information
   - Retention: 30 days after listing expiration
   - Purpose: Marketplace functionality

3. **User Activity Logs**
   - API access logs, error logs
   - Retention: 30 days
   - Purpose: System monitoring and debugging

### GDPR Compliance (EU Users)

#### Data Subject Rights
- **Right to Access**: Users can request their data via API
- **Right to Rectification**: Users can update their information
- **Right to Erasure**: Users can request data deletion
- **Right to Portability**: Data export in JSON format
- **Right to Object**: Users can opt-out of processing

#### Legal Basis
- **Legitimate Interest**: Service provision and improvement
- **Consent**: Marketing communications (opt-in)
- **Contract**: Service delivery

### Privacy Act 2020 Compliance (New Zealand)

#### Information Privacy Principles
- **Principle 1**: Purpose of collection clearly stated
- **Principle 2**: Source of information disclosed
- **Principle 3**: Collection directly from individual
- **Principle 4**: Manner of collection lawful and fair
- **Principle 5**: Storage and security safeguards
- **Principle 6**: Access to personal information
- **Principle 7**: Correction of personal information
- **Principle 8**: Accuracy before use
- **Principle 9**: Agency not to keep for longer than necessary
- **Principle 10**: Use and disclosure limitations
- **Principle 11**: Disclosure outside New Zealand restrictions
- **Principle 12**: Unique identifiers limitations
- **Principle 13**: Sensitive information restrictions

### Automated Data Cleanup

#### Implementation
- Daily cleanup job at 2 AM UTC
- Scans for data older than retention periods
- Soft delete with 7-day recovery window
- Permanent deletion after recovery period

#### Monitoring
- CloudWatch logs for cleanup operations
- Metrics on data volumes processed
- Alerts for cleanup failures

### Data Processing Locations

#### Primary Regions
- **US East (N. Virginia)**: Primary data processing
- **EU West (Ireland)**: EU user data processing
- **Asia Pacific (Sydney)**: APAC user data processing

#### Data Transfer Safeguards
- Standard Contractual Clauses (SCCs) for EU transfers
- Adequate country determinations where applicable
- Encryption in transit and at rest

### Contact Information

#### Data Protection Officer
- Email: privacy@homebusiness.local
- Response time: 30 days maximum

#### Supervisory Authorities
- **EU**: Local Data Protection Authority
- **New Zealand**: Privacy Commissioner

### Policy Updates

This policy is reviewed quarterly and updated as needed.
Last updated: 2024-01-01
Version: 1.0