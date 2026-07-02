import Conversation from "../models/conversationModels.js";
import User from "../models/userModels.js";

export const getUserBySearch = async (req, res) => {
  try {
    const search = req.query.search || "";
    const currentUserId = req.user._id;

    const users = await User.find({
      $and: [
        {
          $or: [
            {
              username: {
                $regex: ".*" + search + ".*",
                $options: "i",
              },
            },
            {
              fullname: {
                $regex: ".*" + search + ".*",
                $options: "i",
              },
            },
          ],
        },
        {
          _id: {
            $ne: currentUserId,
          },
        },
      ],
    })
      .select("-password")
      .select("email");

    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const getCurrentChatters = async (req, res) => {
  try {
    const currentUserId = req.user._id;

    const currentChatters = await Conversation.find({
      participants: currentUserId,
    }).sort({
      updatedAt: -1,
    });

    if (!currentChatters || currentChatters.length === 0) {
      return res.status(200).send([]);
    }

    const participantsIds = currentChatters.reduce((ids, conversation) => {
      const otherParticipants = conversation.participants.filter(
        (id) => id.toString() !== currentUserId.toString()
      );

      return [...ids, ...otherParticipants];
    }, []);

    // Remove duplicate IDs
    const uniqueParticipantIds = [...new Set(participantsIds.map(id => id.toString()))];

    const users = await User.find({
      _id: { $in: uniqueParticipantIds },
    }).select("-password");

    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};