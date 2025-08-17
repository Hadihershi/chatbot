const express = require('express')
const OpenAI = require('openai')
const Conversation = require('../models/Conversation')
const auth = require('../middleware/auth')
const { validateMessage } = require('../middleware/validation')

const router = express.Router()

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

// Send message to AI and get response
router.post('/message', auth, validateMessage, async (req, res) => {
  try {
    const { message } = req.body
    const userId = req.user._id

    // Get or create conversation for user
    let conversation = await Conversation.findOne({ userId }).sort({ updatedAt: -1 })
    if (!conversation) {
      conversation = new Conversation({ userId, messages: [] })
    }

    // Add user message to conversation
    conversation.messages.push({
      text: message,
      isUser: true,
      timestamp: new Date()
    })

    // Prepare conversation context for OpenAI (last 10 messages for context)
    const recentMessages = conversation.messages.slice(-10).map(msg => ({
      role: msg.isUser ? 'user' : 'assistant',
      content: msg.text
    }))

    // Add system message for AI personality
    const systemMessage = {
      role: 'system',
      content: 'You are a helpful, friendly AI assistant. Provide concise, accurate, and helpful responses. Be conversational but professional.'
    }

    try {
      // Call OpenAI API
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [systemMessage, ...recentMessages],
        max_tokens: 150,
        temperature: 0.7,
      })

      const aiResponse = completion.choices[0].message.content

      // Add AI response to conversation
      conversation.messages.push({
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      })

      // Save conversation
      await conversation.save()

      res.json({
        response: aiResponse,
        conversationId: conversation._id
      })

    } catch (openaiError) {
      console.error('OpenAI API error:', openaiError)
      
      // Provide fallback response
      const fallbackResponse = "I'm sorry, I'm having trouble processing your request right now. Please try again in a moment."
      
      conversation.messages.push({
        text: fallbackResponse,
        isUser: false,
        timestamp: new Date()
      })

      await conversation.save()

      res.json({
        response: fallbackResponse,
        conversationId: conversation._id
      })
    }

  } catch (error) {
    console.error('Chat message error:', error)
    res.status(500).json({ message: 'Error processing message' })
  }
})

// Get conversation history
router.get('/conversations', auth, async (req, res) => {
  try {
    const userId = req.user._id
    const conversations = await Conversation.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(10)
      .select('title createdAt updatedAt messages')

    res.json({ conversations })
  } catch (error) {
    console.error('Get conversations error:', error)
    res.status(500).json({ message: 'Error fetching conversations' })
  }
})

// Get specific conversation
router.get('/conversations/:id', auth, async (req, res) => {
  try {
    const userId = req.user._id
    const conversationId = req.params.id

    const conversation = await Conversation.findOne({ 
      _id: conversationId, 
      userId 
    })

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' })
    }

    res.json({ conversation })
  } catch (error) {
    console.error('Get conversation error:', error)
    res.status(500).json({ message: 'Error fetching conversation' })
  }
})

// Delete conversation
router.delete('/conversations/:id', auth, async (req, res) => {
  try {
    const userId = req.user._id
    const conversationId = req.params.id

    const conversation = await Conversation.findOneAndDelete({ 
      _id: conversationId, 
      userId 
    })

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' })
    }

    res.json({ message: 'Conversation deleted successfully' })
  } catch (error) {
    console.error('Delete conversation error:', error)
    res.status(500).json({ message: 'Error deleting conversation' })
  }
})

// Clear all conversations for user
router.delete('/conversations', auth, async (req, res) => {
  try {
    const userId = req.user._id
    await Conversation.deleteMany({ userId })
    res.json({ message: 'All conversations cleared successfully' })
  } catch (error) {
    console.error('Clear conversations error:', error)
    res.status(500).json({ message: 'Error clearing conversations' })
  }
})

module.exports = router
