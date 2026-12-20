# Dealio – Customer Guidance

**Document type:** Customer user guidance for AI Knowledge Base  
**Source:** Frontend implementation – `feature/ai-integration`  
**Version:** 1.0 – Initial draft

## 1. Creating a Quotation Request

Customers can create a quotation request to receive proposals from relevant enterprises.

**Steps:**

1. Open **My Quotation Requests** from the customer navigation.
2. Click **Create Quotation**.
3. Fill in the required information:
   - Product Name
   - Category
   - Subcategory
   - Quantity
   - Description / Detailed Requirements
4. Optionally provide your budget and preferred location.
5. Click **Submit Quotation Request**.

After submission, the request appears under My Quotation Requests.

After submitting your quotation request, relevant enterprises can review it and send you proposals. You will receive notifications when proposals are submitted.

## 2. Viewing Quotation Requests

Customers can view and manage their submitted quotation requests.

**Steps:**

1. Open **My Quotation Requests**.
2. Find your quotation request in the list.
3. Use the search field to find a particular request.
4. Use the status and category filters to narrow down the results.
5. Click **View Details** to open a quotation request.

The quotation details page provides two sections:

- **Quotation Overview:** Displays the submitted product information, requirements, and quotation status.
- **Received Proposals:** Displays proposals submitted by enterprises for that request.

Customers can also view the progress and status of their quotation requests.

## 3. Viewing Received Proposals

Customers can view proposals submitted by enterprises for a quotation request.

**Steps:**

1. Open **My Quotation Requests**.
2. Select the quotation request.
3. Open the **Received Proposals** tab.
4. View the available proposal cards.

Each proposal card displays information such as:

- Enterprise name.
- Proposal status.
- Total offer amount.
- Unit price.
- Quantity.
- Delivery timeline.
- Product name and description.

Customers can search proposals by enterprise name or item name.

To see complete proposal information:

1. Select **View Details** on a proposal card.
2. A proposal details panel opens.
3. Review the enterprise information, item details, pricing, delivery timeline, warranty coverage, replacement policy, and additional notes.

## 4. Accepting a Proposal

Accepting a proposal is an implemented feature.

**Steps:**

1. Open the relevant quotation request.
2. Select **Received Proposals**.
3. Find the proposal you want to accept.
4. Click **View Details**.
5. Review the complete proposal.
6. Click **Accept**.
7. Review the confirmation message.
8. Confirm that you want to accept the proposal.

**Important acceptance rules:**

- Accepting a proposal confirms your supplier agreement with the selected enterprise.
- All other proposals for that quotation are automatically rejected.
- Acceptance cannot be undone through the current acceptance flow.
- The accepted proposal is highlighted and pinned in the received proposals list.

After acceptance, customers can access the accepted enterprise's chat and proceed to payment from the quotation details page.

## 5. Comparing Proposals

Customers can use the AI-powered proposal comparison feature to compare proposals received for a quotation request.

**Steps:**

1. Open **My Quotation Requests**.
2. Select the quotation request.
3. Open the **Received Proposals** section.
4. Click **Compare Proposals**.
5. Dealio analyzes the available proposals and provides a recommended proposal with an explanation.

Proposal comparison is available through the Compare Proposals feature, not within the chat. Direct customers to use this feature rather than attempting to compare proposals in the conversation.

## 6. Chatting with Enterprises

Customers can communicate with enterprises through Dealio chat.

**Opening a chat from a proposal:**

1. Open the relevant quotation request.
2. Go to **Received Proposals**.
3. Find the enterprise you want to contact.
4. Click **Chat** on its proposal card or in the proposal details panel.

**Opening a chat after accepting a proposal:**

1. Open the accepted quotation request.
2. Click **Chat with Seller**.

Customers can also access their conversations through **Chat & Calls** in the customer navigation.

**Chat features:**

- Send and receive text messages.
- Send emojis.
- Attach images.
- View image attachments.
- See whether the other participant is online or offline.
- See unread message counts.
- View message read indicators.
- Search conversations.
- Filter conversations by All Chats or Unread.
- Load older messages.

**Image restrictions:**

- Supported formats: JPEG, PNG, and WebP.
- Maximum image size: 5 MB.

## 7. Making Video Calls

Customers can initiate video calls with enterprises from an existing chat.

**Steps:**

1. Open **Chat & Calls** in navbar.
2. Select the conversation with the enterprise.
3. Click **Video Call** in the chat header.
4. Wait for the other participant to answer.
5. When the participant accepts, the video call starts.

**Receiving a video call:**

1. An incoming video call notification appears.
2. Click **Accept** to join the call.
3. Click **Decline** if you do not want to answer.

During a call, customers can use the available video-call controls and end the call when finished.

**Current feature boundary:** The customer chat interface exposes a Video Call option. Do not promise a separate audio-only calling feature.

## Account Settings

Open **Settings** from the profile menu to manage your account and view legal documents:
- Change email address, phone number, or password.
- View **Terms & Conditions** and **Privacy Policy** under the **Legal** section.
