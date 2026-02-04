const Appointment = require('../models/Appointment');

// @desc    Get my appointments
// @route   GET /api/appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ veteran: req.user.id })
      .populate('provider', 'name type contact address')
      .sort('-appointmentDate');

    res.json({
      status: 'success',
      count: appointments.length,
      data: { appointments }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointments'
    });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointments/:id
exports.getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('provider', 'name type contact address')
      .populate('veteran', 'firstName lastName email phone');

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    // Ensure veteran can only see their own appointments
    if (appointment.veteran._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view this appointment'
      });
    }

    res.json({
      status: 'success',
      data: { appointment }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching appointment'
    });
  }
};

// @desc    Create appointment
// @route   POST /api/appointments
exports.createAppointment = async (req, res) => {
  try {
    const appointmentData = {
      ...req.body,
      veteran: req.user.id
    };

    const appointment = await Appointment.create(appointmentData);
    await appointment.populate('provider', 'name type contact address');

    res.status(201).json({
      status: 'success',
      data: { appointment }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error creating appointment'
    });
  }
};

// @desc    Update appointment
// @route   PUT /api/appointments/:id
exports.updateAppointment = async (req, res) => {
  try {
    let appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    // Ensure veteran can only update their own appointments
    if (appointment.veteran.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this appointment'
      });
    }

    appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('provider', 'name type contact address');

    res.json({
      status: 'success',
      data: { appointment }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error updating appointment'
    });
  }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    if (appointment.veteran.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to cancel this appointment'
      });
    }

    appointment.status = 'Cancelled';
    appointment.cancelledBy = 'veteran';
    appointment.cancelledAt = Date.now();
    appointment.cancellationReason = req.body.reason || '';

    await appointment.save();

    res.json({
      status: 'success',
      data: { appointment }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error cancelling appointment'
    });
  }
};

// @desc    Reschedule appointment
// @route   PUT /api/appointments/:id/reschedule
exports.rescheduleAppointment = async (req, res) => {
  try {
    const { appointmentDate, appointmentTime } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }

    if (appointment.veteran.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to reschedule this appointment'
      });
    }

    appointment.appointmentDate = appointmentDate;
    appointment.appointmentTime = appointmentTime;
    appointment.status = 'Rescheduled';

    await appointment.save();
    await appointment.populate('provider', 'name type contact address');

    res.json({
      status: 'success',
      data: { appointment }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error rescheduling appointment'
    });
  }
};

// @desc    Get upcoming appointments
// @route   GET /api/appointments/filter/upcoming
exports.getUpcomingAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      veteran: req.user.id,
      appointmentDate: { $gte: new Date() },
      status: { $in: ['Scheduled', 'Confirmed'] }
    })
      .populate('provider', 'name type contact address')
      .sort('appointmentDate');

    res.json({
      status: 'success',
      count: appointments.length,
      data: { appointments }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error fetching upcoming appointments'
    });
  }
};
